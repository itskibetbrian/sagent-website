import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { auth, db } from "@/lib/firebase-admin"
import { Timestamp } from "firebase-admin/firestore"
import Stripe from "stripe"

export const runtime = "nodejs"

async function activateFirebaseEntitlement(
  email: string,
  plan: string,
  subscriptionId: string | null,
  stripeCustomerId: string
) {
  const normalizedEmail = email.toLowerCase()
  const entitlement = {
    isPro: true,
    basePlanId: plan === "yearly" ? "web-yearly" : "web-monthly",
    expiryDate: null as Timestamp | null,
    updatedAt: Timestamp.now(),
    source: "stripe",
    stripeCustomerId,
    subscriptionId,
  }

  let expiryDate: Timestamp

  if (subscriptionId) {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId)
    const periodEnd = subscription.items.data[0]?.current_period_end
    if (!periodEnd) {
      throw new Error("Stripe subscription is missing a billing period")
    }
    expiryDate = Timestamp.fromMillis(periodEnd * 1000)
  } else {
    const fallbackMonths = plan === "yearly" ? 12 : 1
    const fallbackDate = new Date()
    fallbackDate.setMonth(fallbackDate.getMonth() + fallbackMonths)
    expiryDate = Timestamp.fromDate(fallbackDate)
  }

  entitlement.expiryDate = expiryDate

  await db
    .collection("emailEntitlements")
    .doc(normalizedEmail)
    .set(entitlement, { merge: true })

  try {
    const firebaseUser = await auth.getUserByEmail(normalizedEmail)

    await db
      .collection("users")
      .doc(firebaseUser.uid)
      .collection("entitlement")
      .doc("pro")
      .set(
        {
          ...entitlement,
        },
        { merge: true }
      )
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "auth/user-not-found"
    ) {
      console.warn("[Stripe] No Firebase user found for paid customer.")
      return
    }
    throw error
  }
}

async function deactivateFirebaseEntitlement(
  stripeCustomerId: string,
  email?: string
) {
  const snapshot = await db
    .collectionGroup("entitlement")
    .where("stripeCustomerId", "==", stripeCustomerId)
    .get()

  await Promise.all(
    snapshot.docs.map((document) =>
      document.ref.set(
        {
          isPro: false,
          updatedAt: Timestamp.now(),
        },
        { merge: true }
      )
    )
  )

  if (email) {
    await db
      .collection("emailEntitlements")
      .doc(email.toLowerCase())
      .set(
        {
          isPro: false,
          updatedAt: Timestamp.now(),
        },
        { merge: true }
      )
  }
}

export async function POST(request: NextRequest) {
  const body = await request.text()
  const sig = request.headers.get("stripe-signature")

  let event: Stripe.Event

  try {
    if (!sig) throw new Error("Missing stripe signature")
    if (!process.env.STRIPE_WEBHOOK_SECRET) throw new Error("Missing stripe webhook secret")
    
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Invalid webhook payload"
    console.error("[Stripe Webhook] Error verifying signature:", message)
    return NextResponse.json({ error: "Webhook signature verification failed" }, { status: 400 })
  }

  // Handle the event
  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session
        const email = session.customer_details?.email || session.customer_email
        const stripeCustomerId =
          typeof session.customer === "string" ? session.customer : session.customer?.id
        const subscriptionId =
          typeof session.subscription === "string"
            ? session.subscription
            : session.subscription?.id

        if (email && stripeCustomerId && session.payment_status === "paid") {
          const plan = session.metadata?.plan === "yearly" ? "yearly" : "monthly"

          await db.collection("subscriptions").doc(email.toLowerCase()).set({
            stripeCustomerId: stripeCustomerId,
            subscriptionId: subscriptionId || null,
            status: "active",
            plan,
            updatedAt: new Date().toISOString()
          }, { merge: true })

          await activateFirebaseEntitlement(
            email.toLowerCase(),
            plan,
            subscriptionId || null,
            stripeCustomerId
          )
        }
        break
      }
      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice
        const customerId =
          typeof invoice.customer === "string"
            ? invoice.customer
            : invoice.customer?.id

        if (customerId) {
          const snapshot = await db.collection("subscriptions")
            .where("stripeCustomerId", "==", customerId)
            .get()

          if (!snapshot.empty) {
            await snapshot.docs[0].ref.set({
              status: "past_due",
              updatedAt: new Date().toISOString(),
            }, { merge: true })
          }
        }
        break
      }
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription
        const stripeCustomerId =
          typeof subscription.customer === "string"
            ? subscription.customer
            : subscription.customer.id
        
        const customersSnapshot = await db.collection("subscriptions")
          .where("stripeCustomerId", "==", stripeCustomerId)
          .get()
          
        if (!customersSnapshot.empty) {
          const doc = customersSnapshot.docs[0]
          await doc.ref.set({
            status: "canceled",
            updatedAt: new Date().toISOString()
          }, { merge: true })
          await deactivateFirebaseEntitlement(
            stripeCustomerId,
            doc.id
          )
        } else {
          await deactivateFirebaseEntitlement(stripeCustomerId)
        }
        break
      }
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription
        const stripeCustomerId =
          typeof subscription.customer === "string"
            ? subscription.customer
            : subscription.customer.id
        
        const customersSnapshot = await db.collection("subscriptions")
          .where("stripeCustomerId", "==", stripeCustomerId)
          .get()
          
        if (!customersSnapshot.empty) {
          const doc = customersSnapshot.docs[0]
          await doc.ref.set({
            status: subscription.status,
            updatedAt: new Date().toISOString()
          }, { merge: true })

          if (
            subscription.status === "canceled" ||
            subscription.status === "unpaid"
          ) {
            await deactivateFirebaseEntitlement(
              stripeCustomerId,
              doc.id
            )
          }
        } else if (
          subscription.status === "canceled" ||
          subscription.status === "unpaid"
        ) {
          await deactivateFirebaseEntitlement(stripeCustomerId)
        }
        break
      }
      default:
        console.log(`[Stripe Webhook] Unhandled event type ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("[Stripe Webhook] Error processing event:", error)
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    )
  }
}
