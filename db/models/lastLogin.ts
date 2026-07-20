import mongoose, { Schema, InferSchemaType, model } from 'mongoose'

const lastLoginSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
    },
    loginDate: {
      type: Date,
      required: true
    }
  },
  {
    timestamps: true
  }
)

type LastLogin = InferSchemaType<typeof lastLoginSchema>
type LastLoginWithId = LastLogin & {
  _id: mongoose.Types.ObjectId
}
const LastLoginModel = model('LastLogin', lastLoginSchema)

export { LastLogin, LastLoginModel, lastLoginSchema, LastLoginWithId }
