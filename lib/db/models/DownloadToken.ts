import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IDownloadToken extends Document {
  token: string
  fileId: string
  expiresAt: Date
  used: boolean
  createdAt: Date
}

const DownloadTokenSchema = new Schema<IDownloadToken>({
  token: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  fileId: {
    type: String,
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    index: true,
  },
  used: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 3600, // Auto-delete after 1 hour
  },
})

const DownloadToken: Model<IDownloadToken> =
  mongoose.models.DownloadToken ||
  mongoose.model<IDownloadToken>('DownloadToken', DownloadTokenSchema)

export default DownloadToken
