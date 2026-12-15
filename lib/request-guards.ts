import { createHash } from "node:crypto"
import type { NextRequest } from "next/server"
import { db } from "@/lib/firebase-admin"

const MAX_REQUEST_BYTES = 16 * 1024

export class RequestInputError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message)
    this.name = "RequestInputError"
  }
}

export async function readJsonBody(request: Request): Promise<unknown> {
  const contentLength = Number(request.headers.get("content-length") || 0)
  if (contentLength > MAX_REQUEST_BYTES) {
    throw new RequestInputError("Request body is too large", 413)
  }
  if (!request.body) throw new RequestInputError("A JSON body is required")

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let length = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      length += value.byteLength
      if (length > MAX_REQUEST_BYTES) {
        await reader.cancel()
        throw new RequestInputError("Request body is too large", 413)
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  try {
    const body = new Uint8Array(length)
    let offset = 0
    for (const chunk of chunks) {
      body.set(chunk, offset)
      offset += chunk.byteLength
    }
    return JSON.parse(new TextDecoder().decode(body)) as unknown
  } catch (error) {
    if (error instanceof RequestInputError) throw error
    throw new RequestInputError("Request body must contain valid JSON")
  }
}

export function getRequestClientAddress(request: NextRequest): string | null {
  // Prefer headers set by the hosting proxy. For forwarded-for, use the last
  // hop, which is normally the address appended by the trusted ingress proxy.
  const address =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim()
  if (address && address.length <= 128) return address
  return process.env.NODE_ENV === "development" ? "127.0.0.1" : null
}

export async function enforceRateLimit(
  request: NextRequest,
  scope: string,
  limit: number,
  windowMs: number
): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  const address = getRequestClientAddress(request)
  if (!address) throw new Error("Trusted client IP header is missing")

  const now = Date.now()
  const windowStart = Math.floor(now / windowMs) * windowMs
  const key = createHash("sha256").update(`${scope}:${address}`).digest("hex")
  const ref = db.collection("_rateLimits").doc(key)

  return db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(ref)
    const current = snapshot.data()
    const storedCount = Number(current?.count)
    const count = current?.windowStart === windowStart && Number.isSafeInteger(storedCount) && storedCount >= 0
      ? storedCount
      : 0
    if (count >= limit) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((windowStart + windowMs - now) / 1000)),
      }
    }

    transaction.set(ref, {
      windowStart,
      count: count + 1,
      expiresAt: new Date(windowStart + windowMs * 2),
    })
    return { allowed: true, retryAfterSeconds: 0 }
  })
}

export function rateLimitResponse(retryAfterSeconds: number) {
  return Response.json(
    { error: "Too many requests. Please try again shortly." },
    { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
  )
}
