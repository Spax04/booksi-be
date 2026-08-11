// dao/RefreshTokenDao.ts
import { RefreshTokenModel, RefreshTokenWithId } from '../db/models/refreshTokens';
import mongoose from 'mongoose';
import crypto from 'crypto';

export class RefreshTokenDao {

  // Hash raw token before storing/querying — never store or match on raw tokens
  private hashToken(rawToken: string): string {
    return crypto.createHash('sha256').update(rawToken).digest('hex');
  }

  async createRefreshToken(userId: string, rawToken: string, expiresAt: Date, userAgent?: string) {
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      if (!RefreshTokenModel.collection) {
        await RefreshTokenModel.createCollection()
      }

      const tokenHash = this.hashToken(rawToken);

      const data: RefreshTokenWithId = await RefreshTokenModel.create({
        userId,
        tokenHash,
        expiresAt
      })

      return { success: true, data, msg: `RefreshToken with id ${data._id} created for user ${userId}` }

    } catch (ex) {
      console.log('ERROR! createRefreshToken threw an exception', ex);
      return { success: false, msg: 'createRefreshToken failed' };
    } finally {
      await mongoose.disconnect()
    }
  }

  async getByToken(rawToken: string) {
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      if (mongoose.connection.readyState !== 1) {
        throw new Error('MongoDB is not connected')
      }

      const tokenHash = this.hashToken(rawToken);

      const token: RefreshTokenWithId | null = await RefreshTokenModel.findOne({
        tokenHash,
        revokedAt: null,
        expiresAt: { $gt: new Date() }
      }).exec()

      if (token) {
        return { success: true, token };
      } else {
        return { success: false };
      }
    } catch (ex) {
      console.log('ERROR! getByToken threw an exception', ex);
      return { success: false };
    } finally {
      await mongoose.disconnect()
    }
  }

  async revokeToken(rawToken: string) {
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      const tokenHash = this.hashToken(rawToken);

      await RefreshTokenModel.updateOne(
        { tokenHash },
        { $set: { revokedAt: new Date() } }
      ).exec();

      return { success: true, msg: 'revokeToken OK' };
    } catch (ex) {
      console.log('ERROR! revokeToken threw an exception', ex);
      return { success: false };
    } finally {
      await mongoose.disconnect()
    }
  }

  async revokeAllTokensForUser(userId: string) {
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      await RefreshTokenModel.updateMany(
        { userId, revokedAt: null },
        { $set: { revokedAt: new Date() } }
      ).exec();

      return { success: true, msg: `All tokens revoked for user ${userId}` };
    } catch (ex) {
      console.log('ERROR! revokeAllTokensForUser threw an exception', ex);
      return { success: false };
    } finally {
      await mongoose.disconnect()
    }
  }

  async deleteExpiredTokens() {
    // Optional manual cleanup — the TTL index in the schema already handles this automatically,
    // but useful if you want to force-clean on demand (e.g. in a cron job or admin action).
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      const result = await RefreshTokenModel.deleteMany({
        expiresAt: { $lte: new Date() }
      }).exec();

      return { success: true, deletedCount: result.deletedCount };
    } catch (ex) {
      console.log('ERROR! deleteExpiredTokens threw an exception', ex);
      return { success: false };
    } finally {
      await mongoose.disconnect()
    }
  }
}