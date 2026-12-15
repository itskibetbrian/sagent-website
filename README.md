# sagent-website

## Production configuration

Copy `.env.example` into the local environment or configure the same variables in
the deployment secret store. Do not commit real values. Production requires
Stripe live credentials and a live webhook secret, a Firebase Admin service
account, Turnstile secret and allowed hostnames, Resend credentials and audience,
and a sender address on a verified domain. Set `NEXT_PUBLIC_APP_URL` to the
canonical HTTPS origin.

Deploy Firestore rules and indexes with `firebase deploy --only firestore`. This
also configures TTL cleanup for the `_rateLimits.expiresAt` field. Rate limiting
uses Firebase Admin transactions; requests fail closed if the trusted client IP
header or Firebase connection is unavailable. Configure the ingress proxy to
strip and set `CF-Connecting-IP` or `X-Real-IP` (or append the client's address
as the last `X-Forwarded-For` entry).

Enable Vercel Web Analytics for the production project in its dashboard. The
site records page views and a `web_subscription_purchase` custom event after a
paid Stripe session is verified. There is no web signup flow in this repository;
mobile app signup analytics must be configured in the mobile app project.

Firestore backups, restore drills, production email deliverability, and mobile
account lifecycle flows are operational or separate-project responsibilities;
they cannot be configured from this website repository alone.
