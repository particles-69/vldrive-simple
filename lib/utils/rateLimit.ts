import { NextRequest } from 'next/server'
import { connectDB } from '@/lib/db/mongodb'
import RateLimit from '@/lib/db/models/RateLimit'

export interface RateLimitConfig {
  windowMs: number // Time window in milliseconds
  max: number // Max requests per window
}

const defaultConfig: RateLimitConfig = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per 15 minutes
}

export async function checkRateLimit(
  request: NextRequest,
  endpoint: string,
  config: RateLimitConfig = defaultConfig
): Promise<{ allowed: boolean; remaining: number; resetAt: Date }> {
  try {
    await connectDB()

    // Get identifier (IP address)
    const identifier = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'

    const now = new Date()
    const resetAt = new Date(now.getTime() + config.windowMs)

    // Find or create rate limit record
    let rateLimit = await RateLimit.findOne({ identifier, endpoint })

    if (!rateLimit) {
      // Create new record
      rateLimit = await RateLimit.create({
        identifier,
        endpoint,
        count: 1,
        resetAt,
      })

      return { allowed: true, remaining: config.max - 1, resetAt }
    }

    // Check if window has expired
    if (rateLimit.resetAt < now) {
      // Reset the counter
      rateLimit.count = 1
      rateLimit.resetAt = resetAt
      await rateLimit.save()

      return { allowed: true, remaining: config.max - 1, resetAt }
    }

    // Increment counter
    rateLimit.count += 1
    await rateLimit.save()

    const allowed = rateLimit.count <= config.max
    const remaining = Math.max(0, config.max - rateLimit.count)

    return { allowed, remaining, resetAt: rateLimit.resetAt }
  } catch (error) {
    console.error('Rate limit check error:', error)
    // Allow request if rate limiting fails
    return { allowed: true, remaining: config.max, resetAt: new Date() }
  }
}
