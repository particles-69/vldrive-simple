import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IRateLimit extends Document {
  identifier: string // IP address or user ID
  endpoint: string
  count: number
  resetAt: Date
}

const RateLimitSchema = new Schema<IRateLimit>({
  identifier: {
    type: String,
    required: true,
  },
  endpoint: {
    type: String,
    required: true,
  },
  count: {
    type: Number,
    default: 0,
  },
  resetAt: {
    type: Date,
    required: true,
    expires: 0, // Auto-delete when resetAt is reached
  },
})

// Compound index for efficient lookups
RateLimitSchema.index({ identifier: 1, endpoint: 1 }, { unique: true })

const RateLimit: Model<IRateLimit> =
  mongoose.models.RateLimit || mongoose.model<IRateLimit>('RateLimit', RateLimitSchema)

export default RateLimit
