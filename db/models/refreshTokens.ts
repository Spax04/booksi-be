import mongoose, { Schema, InferSchemaType, model } from 'mongoose'

const refreshTokenSchema = new Schema(
  {
   userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    tokenHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    revokedAt: { type: Date, default: null },
  },
  {
    timestamps: true
  }
)

type RefreshToken = InferSchemaType<typeof refreshTokenSchema>
type RefreshTokenWithId = RefreshToken & {
  _id: mongoose.Types.ObjectId
}
const RefreshTokenModel = model('RefreshToken', refreshTokenSchema)

export { RefreshToken, RefreshTokenModel, refreshTokenSchema, RefreshTokenWithId }
