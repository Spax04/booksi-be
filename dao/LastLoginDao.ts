import { clean } from '../common';
const moment = require('moment-timezone');
const Models = require('../db/models/');


export class LastLoginDao {

  async getAllLastLogins() {
    try {
      const lastLoginArray = await Models.lastLogin.findAll({ where: {}, logging: false });
      const lastLogins = lastLoginArray.map((lastLoginData: any) => lastLoginData.dataValues);
      if (lastLogins) {
        return {success: true, lastLogins};
      } else {
        return {success: false};
      }
    } catch (ex) {
      console.log('ERROR! getAllLastLogins threw an exception', ex);
      return {success: false};
    }
  }

  async getAllLastLoginsCount() {
    try {
      const lastLoginsCount = await Models.lastLogin.count({ where: {}, logging: false });
      if (lastLoginsCount) {
        return lastLoginsCount;
        return {success: true, lastLoginsCount};
      } else {
        return {success: false};
      }
    } catch (ex) {
      console.log('ERROR! getAllLastLoginsCount threw an exception', ex);
      return {success: false};
    }
  }

  async upsertLastLoginByEmail(email: string, loginVia: string) {
    try {
      await Models.lastLogin.upsert({
        email,
        loginVia,
        loginDate: moment()
      }, {where: { email }, logging: false});
      return {success: true};
    } catch (ex) {
      console.log('ERROR! upsertLastLoginByEmail threw an exception', ex);
      return {success: false};
    }
  }

}
