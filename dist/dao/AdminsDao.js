"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminsDao = void 0;
const common_1 = require("../common");
const { Op } = require('@sequelize/core');
const lodash_1 = require("lodash");
const Models = require('../db/models/');
class AdminsDao {
    async getAllAdmins() {
        try {
            const adminsArray = await Models.admins.findAll({ where: {}, logging: false });
            const admins = adminsArray.map((user) => user.dataValues);
            if (admins && admins.length > 0) {
                return { success: true, users: admins };
            }
            else {
                return { success: false, users: [] };
            }
        }
        catch (ex) {
            console.log('ERROR! getAllAdmins threw an exception', ex);
            return {};
        }
    }
    async getAdminByEmail(email) {
        try {
            const admin = await Models.admins.findOne({ where: { email: { [Op.iLike]: email } }, logging: false });
            if (admin) {
                return { success: true, user: admin.dataValues };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getAdminByEmail threw an exception', ex);
            return { success: false };
        }
    }
    async getAdminByEmailAndPassword(email, password) {
        try {
            const admin = await Models.admins.findOne({ where: { email: { [Op.iLike]: (0, lodash_1.toLower)(email) }, password }, logging: false });
            if (admin) {
                return { success: true, user: admin.dataValues };
            }
            else {
                console.log('WARNING! ADMINS DAO - NO USER FOUND!', { email, password });
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getAdminByEmailAndPassword threw an exception', ex);
            return { success: false };
        }
    }
    async updateAdminByEmail(email, updateData) {
        try {
            await Models.admins.update({ ...(0, common_1.clean)(updateData) }, {
                where: {
                    email: { [Op.iLike]: (0, lodash_1.toLower)(email) }
                },
                logging: false
            });
            return { success: true, msg: 'updateAdminByEmail OK' };
        }
        catch (ex) {
            console.log('ERROR! updateAdminByEmail threw an exception:', ex);
            return { success: false };
        }
    }
}
exports.AdminsDao = AdminsDao;
//# sourceMappingURL=AdminsDao.js.map