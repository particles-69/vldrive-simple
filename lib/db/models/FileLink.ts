import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IFileLink extends Document {
  uniqueId: string
  title: string
  description?: string
  links: {
    url: string
    name: string
    fileId?: string
    mimeType?: string
    size?: number
    type: 'drive' | 'other'
  }[]
  createdBy: string
  createdAt: Date
  updatedAt: Date
  views: number
  isPublic: boolean
}

const FileLinkSchema = new Schema<IFileLink>(
  {
    uniqueId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    links: [
      {
        url: {
          type: String,
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        fileId: {
          type: String,
        },
        mimeType: {
          type: String,
        },
        size: {
          type: Number,
        },
        type: {
          type: String,
          enum: ['drive', 'other'],
          default: 'other',
        },
      },
    ],
    createdBy: {
      type: String,
      required: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

const FileLink: Model<IFileLink> =
  mongoose.models.FileLink || mongoose.model<IFileLink>('FileLink', FileLinkSchema)

export default FileLink
