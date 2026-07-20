import mongoose, { Schema, InferSchemaType, model } from 'mongoose'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const contactUsSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [emailRegex, 'Please provide a valid email address']
    },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    submittedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true
  }
)

type ContactUs = InferSchemaType<typeof contactUsSchema>
type ContactUsWithId = ContactUs & {
  _id: mongoose.Types.ObjectId
}
const ContactUsModel = model('ContactUs', contactUsSchema)

export { ContactUs, ContactUsModel, contactUsSchema, ContactUsWithId }
