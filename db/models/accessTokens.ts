import mongoose, { Schema, InferSchemaType, model } from 'mongoose'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const accessTokensSchema = new Schema(
  {
    token: { type: String, required: true },
    code: { type: String, required: true }
  },
  {
    timestamps: true
  }
)

type AccessTokens = InferSchemaType<typeof accessTokensSchema>
type AccessTokensWithId = AccessTokens & {
  _id: mongoose.Types.ObjectId
}
const AccessTokensModel = model('AccessTokens', accessTokensSchema)

export { AccessTokens, AccessTokensModel, accessTokensSchema, AccessTokensWithId }
