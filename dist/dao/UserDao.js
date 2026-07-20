"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserDao = void 0;
const common_1 = require("../common");
const { Op } = require('@sequelize/core');
const lodash_1 = require("lodash");
const defaults_1 = require("../common/defaults");
const moment = require('moment-timezone');
const Models = require('../db/models/');
class UserDao {
    async getAllUsers() {
        try {
            const usersArray = await Models.users.findAll({ where: {}, logging: false });
            const users = usersArray.map((user) => user.dataValues);
            if (users && users.length > 0) {
                return users;
            }
            else {
                return [];
            }
        }
        catch (ex) {
            console.log('ERROR! getAllUsers threw an exception', ex);
            return {};
        }
    }
    async getAllUsersCount() {
        try {
            const usersCount = await Models.users.count({ where: {}, logging: false });
            if (usersCount) {
                return usersCount;
            }
            else {
                return -1;
            }
        }
        catch (ex) {
            console.log('ERROR! getAllUsersCount threw an exception', ex);
            return -1;
        }
    }
    async getUserByEmail(email) {
        try {
            const user = await Models.users.findOne({ where: { email: { [Op.iLike]: email } }, logging: false });
            if (user) {
                return { success: true, user: user.dataValues };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getUserByEmail threw an exception', ex);
            return { success: false };
        }
    }
    async getUsersByEmails(emails) {
        try {
            const usersArray = await Models.users.findAll({ where: { email: emails }, logging: false });
            const users = usersArray.map((user) => user.dataValues);
            if (users && users.length > 0) {
                return { success: true, users };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getUserByEmail threw an exception', ex);
            return { success: false };
        }
    }
    async getUserByEmailAndPassword(email, password) {
        try {
            const user = await Models.users.findOne({ where: { email: { [Op.iLike]: (0, lodash_1.toLower)(email) }, password }, logging: false });
            if (user) {
                return { success: true, user: user.dataValues };
            }
            else {
                console.log('WARNING! USER DAO - NO USER FOUND!', { email, password });
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getUserByEmailAndPassword threw an exception', ex);
            return { success: false };
        }
    }
    async removeShopByName(userEmails, shopName) {
        try {
            const { success: getUsersSuccess, users } = await this.getUsersByEmails(userEmails);
            const usersWithoutShops = [];
            if (!getUsersSuccess) {
                return { success: false, msg: 'removeShopByName OK' };
            }
            for (let i = 0; i < users.length; i++) {
                const updateObject = {};
                let shouldUpdate = false;
                const user = users[i];
                let userShops = user.shops;
                // update shops if needed
                if (userShops && userShops.includes(shopName)) {
                    userShops = userShops.filter((record) => !userShops.includes(shopName));
                    updateObject.shops = userShops;
                    shouldUpdate = true;
                }
                // update default shop if needed
                if (user.defaultShop == shopName && userShops.length > 0) {
                    updateObject.defaultShop = updateObject.shops[0] || '';
                    shouldUpdate = true;
                }
                if (updateObject.shops.length == 0 || updateObject.defaultShop == '') {
                    usersWithoutShops.push({ email: user.email, avatarFile: user.avatarFile });
                }
                if (shouldUpdate) {
                    await Models.users.update({ ...updateObject }, { where: { email: { [Op.iLike]: user.email } } });
                }
            }
            return { success: true, msg: 'removeShopByName OK', usersWithoutShops };
        }
        catch (ex) {
            console.log('ERROR! removeShopByName threw an exception', ex);
            return { success: false, msg: 'removeShopByName failed' };
        }
    }
    async createNewUser(shopName, userEmail, userName, password, isOwner = false) {
        try {
            const preExistingUser = await Models.users.findOne({ where: { email: { [Op.iLike]: userEmail } }, logging: false });
            const userDefaults = isOwner ? defaults_1.installation_defaultOwnerUserData : defaults_1.defaultNewStaffUserData;
            const newUserData = {
                name: userName,
                password,
                defaultShop: shopName,
                ...userDefaults
            };
            if (!preExistingUser) {
                if (isOwner) {
                    newUserData.ownedShops = [shopName];
                }
                // console.log('createNewUser - creating new user', { email: userEmail, ...newUserData, shops: [shopName] });
                const createdAt = moment();
                await Models.users.create({ createdAt, email: userEmail, ...newUserData, shops: [shopName] }, { logging: false });
                return ({ success: true, msg: 'createNewUser ok' });
            }
            else {
                console.log('WARNING! createNewUser - user already exists, updating to defaults', { userEmail });
                const currentShops = preExistingUser.shops || [];
                const newShopsData = [...currentShops.filter((name) => name != shopName), shopName];
                if (isOwner) {
                    const currentOwnedShops = preExistingUser.ownedShops || [];
                    const newOwnedShopsData = [...currentOwnedShops.filter((name) => name != shopName), shopName];
                    newUserData.ownedShops = newOwnedShopsData;
                }
                await Models.users.update({ ...newUserData, shops: newShopsData }, { where: { email: { [Op.iLike]: userEmail } }, logging: false });
                return ({ success: true, msg: 'createNewUser - updated to defaults' });
            }
        }
        catch (ex) {
            console.log('ERROR! createNewUser threw an exception', ex);
            return ({ success: false, msg: 'createNewUser failed' });
        }
    }
    async updateUserByEmail(email, updateData) {
        try {
            await Models.users.update({ ...(0, common_1.clean)(updateData) }, {
                where: {
                    email: { [Op.iLike]: (0, lodash_1.toLower)(email) }
                },
                logging: false
            });
            return { success: true, msg: 'updateUserByEmail OK' };
        }
        catch (ex) {
            console.log('ERROR! updateUserByEmail threw an exception:', ex);
            return { success: false };
        }
    }
    async updateUserPhoneByEmail(email, phone) {
        try {
            await Models.users.update({ ...(0, common_1.clean)(phone) }, {
                where: {
                    email: { [Op.iLike]: (0, lodash_1.toLower)(email) }
                },
                logging: false
            });
            return { success: true, msg: 'updateUserPhoneByEmail OK' };
        }
        catch (ex) {
            console.log('ERROR! updateUserPhoneByEmail threw an exception:', ex);
            return { success: false };
        }
    }
}
exports.UserDao = UserDao;
//# sourceMappingURL=UserDao.js.map