import { clean } from '../common';
const { Op } = require('@sequelize/core');
import { toLower } from 'lodash';
import {
  defaultNewStaffUserData,
  installation_defaultOwnerUserData
} from '../common/defaults';
import { IUserPhone } from '../Types/common';
import { UserModel, UserWithId } from '../db/models/user';
import mongoose from 'mongoose';
import { EncryptionService } from '../services/EncryptionService';
const moment = require('moment-timezone');

const Models = require('../db/models/');


export class UserDao {

  async getUserByEmail(email: string) {
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      if (mongoose.connection.readyState !== 1) {
        throw new Error('MongoDB is not connected')
      }

      const user: UserWithId | null = await UserModel.findOne({ email: email }).exec()     
      if (user) {
        return { success: true, user};
      } else {
        return { success: false };
      }
    } catch (ex) {
      console.log('ERROR! getUserByEmail threw an exception', ex);
      return { success: false };
    }finally {
      await mongoose.disconnect()
    }
  }

  async getUserByEmailAndPassword(email: string, password: string) {
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      if (mongoose.connection.readyState !== 1) {
        throw new Error('MongoDB is not connected')
      }
      const hashedPassword = await new EncryptionService().hashPassword(password);
      const user: UserWithId | null = await UserModel.findOne({ email: email, password: hashedPassword }).exec()

      if (user) {
        return { success: true, user};
      } else {
        return { success: false };
      }
    } catch (ex) {
      console.log('ERROR! getUserByEmailAndPassword threw an exception', ex);
      return { success: false };
    }finally {
      await mongoose.disconnect()
    }
  }

  async getUserByResetToken(resetToken: string) {
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      if (mongoose.connection.readyState !== 1) {
        throw new Error('MongoDB is not connected')
      }
      const user: UserWithId | null = await UserModel.findOne({ reset_token: resetToken }).exec()

      if (user) {
        return { success: true, user};
      } else {
        return { success: false };
      }
    }catch (ex) {
      console.log('ERROR! getUserByResetToken threw an exception', ex);
      return { success: false };
    }finally {
      await mongoose.disconnect()
    }
  }

  async createNewUser(userEmail: string,  password: string) {
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      if (!UserModel.collection) {
        await UserModel.createCollection()
      }

      const newUserData = {
        email: userEmail,
        password
      };

      const data: UserWithId = await UserModel.create(newUserData)

      return { success: true, data, msg: `User with id ${data._id} and email ${data.email} has been created` }

    } catch (ex) {
      console.log('ERROR! createNewUser threw an exception', ex);
      return ({ success: false, msg: 'createNewUser failed' });
    }finally {
      await mongoose.disconnect()
    }
  }

  async updateUserByEmail(email: any, updateData: any) {
    try {
      await mongoose.connect(process.env.DATABASE_URL as string)

      await UserModel.updateOne({ email: email }, { $set: updateData }).exec();

      return { success: true, msg: 'updateUserByEmail OK' };
    } catch (ex) {
      console.log('ERROR! updateUserByEmail threw an exception:', ex);
      return { success: false };
    }finally {
      await mongoose.disconnect()
    }
  }
}
