"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersMappingDao = void 0;
const common_1 = require("../common");
const Models = require('../db/models/');
class OrdersMappingDao {
    // tslint:disable-next-line:no-null-keyword
    async getOrdersMappingByShopName(shopName) {
        try {
            const ordersMappingArray = await Models.ordersMapping.findAll({ where: { shopName }, logging: false });
            const ordersMapping = ordersMappingArray.map((orderMapping) => orderMapping.dataValues);
            if (ordersMapping) {
                return { success: true, msg: 'getOrdersMappingByShopName OK', ordersMapping };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! OrdersMappingDao - getOrdersMappingByShopName threw an exception', { shopName, ex });
            return { success: false };
        }
    }
    async getOrdersMappingByEmailsAndMonthYears(shopName, monthYears, emails = null) {
        try {
            const where = { shopName, monthYear: monthYears, email: emails };
            // tslint:disable-next-line:no-null-keyword
            if (emails == null) {
                delete where.email;
            }
            const ordersMappingArray = await Models.ordersMapping.findAll({ where, logging: false });
            const ordersMapping = ordersMappingArray.map((orderMapping) => orderMapping.dataValues);
            if (ordersMapping) {
                return { success: true, msg: 'getOrdersMappingByEmailsAndMonthYears OK', ordersMapping };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! OrdersMappingDao - getOrdersMappingByEmailsAndMonthYears threw an exception', ex);
            return { success: false };
        }
    }
    async upsertOrdersMappingByEmailsAndMonthYear(shopName, updateObject) {
        try {
            const newMapping = {
                shopName,
                ...(0, common_1.clean)(updateObject)
            };
            const ordersMappingData = await Models.ordersMapping.upsert(newMapping, { logging: false });
            const ordersMapping = ordersMappingData.dataValues;
            if (ordersMapping) {
                return { success: true, msg: 'upsertOrdersMappingByEmailsAndMonthYear OK', ordersMapping };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! OrdersMappingDao - upsertOrdersMappingByEmailsAndMonthYear threw an exception', ex);
            return { success: false };
        }
    }
}
exports.OrdersMappingDao = OrdersMappingDao;
//# sourceMappingURL=OrdersMappingDao.js.map