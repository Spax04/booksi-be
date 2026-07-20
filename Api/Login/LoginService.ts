import { clean, createToken, decodeToken, hashString } from '../../common';
const Models = require('../../db/models');
const { Op } = require('@sequelize/core');
import { toLower } from 'lodash';
const moment = require('moment-timezone');
import { UserDao } from '../../dao/UserDao';
import { LastLoginDao } from '../../dao/LastLoginDao';
const redisClient = require('../../db/redisClient');
import { EncryptionService } from '../../services/EncryptionService';
import { EmailService } from '../../services/EmailService';


export interface IBKSTOKEN {
  userName: string;
  avatarFile: string;
  defaultShop: string;
  shops: Array<string>;
  email: string;
  password: string;
  expiration: string;
  issuedAt?: string;
  settings: any;
  permissions: {
   permissionLevel: string;
   visibility: any;
   actions: any;
  };
  subscription: any;
}

export class LoginService {

  // tslint:disable-next-line:no-null-keyword
  async authenticate(email: string, password: string,) {
    const data = {
        user: {} as any,
        authToken: ''
      };

      const { success: getUserSuccess, user } = await new UserDao().getUserByEmailAndPassword(email, password);
      if (getUserSuccess) {
       
        data.user = user;

        data.authToken = createToken(clean({
          email,
          password,
          expiration: moment().add(2, 'days'),
          issuedAt: moment()
        }));
        await redisClient.saveUserToken(hashString(email), data.authToken);
        await new LastLoginDao().upsertLastLoginByEmail( email, 'mobile');
        return ({success: true, data, msg: 'login OK' });
      } else {
        return ({success: false, status: 406, msg: 'Please check your credentials and try again.' });
      }
  }
  
  async reset(email: string) {
    try {
      const resetToken = hashString(email + moment().format());

      const { success: getUserSuccess, user } = await new UserDao().getUserByEmail(email);
      if (!getUserSuccess) {
        return { success: false, status: 401, msg: 'user not found for this email address:' + email };
      }
      await new UserDao().updateUserByEmail(email, { reset_token: resetToken });
      const resetLink = process.env.FRONTEND_BASE_DOMAIN + '/reset-pass?resetToken=' + resetToken;

      const subject = "Password Reset Request";
      const text = `You have requested to reset your password. Please click the link below to reset your password:\n\n` +
        `${resetLink}\n\n` +
        `If you did not request a password reset, please ignore this email.\n\n` +
        `Best regards,\nBooksi team`;
      await new EmailService().sendEmail(email, subject, text);
      return { success: true, msg: 'reset email sent' };  
    } catch (ex) {
      console.log('ERROR! reset password threw an exception', ex);
      return { success: false, msg: 'reset exception' };
    }
  }

  async deAuthenticate(email: string) {
    try {
      const redisKey = hashString(email);
      const { success, result } = await redisClient.set(redisKey, 'deAuth');
      if (!success) {
        return { success: false, msg: 'deAuthenticate user failed' };
      }
      return { success: true, msg: 'deAuthenticate user OK' };
    } catch (ex) {
      console.log('ERROR! deAuthenticate threw an exception', ex);
      return { success: false, msg: 'deAuthenticate exception' };
    }
  }

  async setPassword(resetToken: string, password: string) {
    try {
      const {success: getUserToResetSuccess, user: userToReset} = await new UserDao().getUserByResetToken(resetToken);
      if (!getUserToResetSuccess) {
        console.log('user not found', resetToken, password);
        return {success: false, msg: 'user not found'};
      }

      const {success: getUserSuccess, user} = await new UserDao().getUserByResetToken(resetToken);
      if (!getUserSuccess) {
        console.log('user not found', resetToken, password);
        return {success: false, msg: 'user not found'};
      }

      await new UserDao().updateUserByEmail(user!.email, { password, reset_token: null });


      await this.deAuthenticate(user!.email);
      return {success: true, userEmail: userToReset!.email, msg: 'setPassword OK'};
    } catch (ex) {
      console.log('ERROR! setPassword threw an exception', ex);
      return {success: false, msg: 'setPassword failed!'};
    }
  }

  async register(email: string, password: string) {
    try {
      const user = await new UserDao().getUserByEmail(email);
      if (!user.success) {
        // create new user

        const hashedPassword = await new EncryptionService().hashPassword(password);
        const {success: createNewUserSuccess} = await new UserDao().createNewUser(toLower(email),  hashedPassword);
        if (!createNewUserSuccess) {
          console.log('Login - Register - createNewUser failed');
          return {success: false, msg: 'mailRegister - createNewUser failed'};
        }
        // update personnel status
        const { success: varificationEmailSuccess, msg: verificationEmailMsg } = await this.sendConfirmEmail(email)
        //! save to redis awaiting email verification
        return ({success: true, msg: 'mailRegister success'});
      } else {
        console.log('Login - Register - user already exists', { email });
        return ({success: false ,msg: 'User already created for this email address:' + email});
      }
    } catch (ex) {
      console.log('ERROR! mailRegister threw an exception', ex);
      return ({success: false, msg: 'mailRegister failed'});
    }
  }

  async sendConfirmEmail(email: string) {
    try {
      // Generate the verification link

      const generatoedAccessToken = createToken(email);
      const verificationLink = `${process.env.BASE_URL}/login/confirm-email/${generatoedAccessToken}`;

      // Email subject
      const subject = "Email Verification";

      // Email text including a subtitle and the verification link
      const text =
        `Thank you for registering. Please verify your email address by clicking the link below:\n\n` +
        `Verification Link: ${verificationLink}\n\n` +
        `If you did not create this account, please ignore this email.\n\n` +
        `Best regards,\nReshmira team`;

      // Send the email
      console.log('About to send email...');
      await new EmailService().sendEmail(email, subject, text);

      return { success: true, msg: `Email sent successfully!` };
    } catch (err: any) {
      return { success: false, msg: `Email send error: ${err.message}` };
    }
  };

  async confirmEmail(accessToken: string) {
    try {
      const decodedEmail = decodeToken(accessToken); // Assuming the accessToken is the email itself for simplicity
      if (!decodedEmail) {
        return { success: false, msg: 'Invalid access token' };
      }
      const { success: getUserSuccess, user } = await new UserDao().getUserByEmail(decodedEmail);
      if (!getUserSuccess || !user) {
        return { success: false, msg: 'User not found for this email address' };
      }
      await new UserDao().updateUserByEmail(decodedEmail, { confirmed: true });
      return { success: true, msg: 'Email confirmed successfully!' };
    }catch (err: any) {
      return { success: false, msg: `Email confirmation error: ${err.message}` };
    }finally {

    }

  }

}
