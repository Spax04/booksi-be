"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillingDao = void 0;
const Models = require('../db/models/');
class BillingDao {
    async getAllBillingDataByShopName(shopName) {
        try {
            const billingDataArray = await Models.billing.findAll({ where: { shopName }, logging: false });
            const billingData = billingDataArray.map((accessToken) => accessToken.dataValues);
            return { success: true, billingData };
        }
        catch (ex) {
            console.log('ERROR! BillingDao - getAllBillingDataByShopName threw an exception', ex);
            return { success: false };
        }
    }
    async getBillingDataByShopNameAndMonthYear(shopName, monthYear) {
        try {
            const billingDataArray = await Models.billing.findAll({ where: { shopName, monthYear }, logging: false });
            const billingData = billingDataArray.map((accessToken) => accessToken.dataValues);
            return { success: true, billingData };
        }
        catch (ex) {
            console.log('ERROR! BillingDao - getBillingDataByShopNameAndMonthYear threw an exception', ex);
            return { success: false };
        }
    }
    async getAllBillingDataByShopNames(shopNames) {
        try {
            const billingDataArray = await Models.billing.findAll({ where: { shopName: shopNames }, logging: false });
            const billingData = billingDataArray.map((accessToken) => accessToken.dataValues);
            return { success: true, billingData };
        }
        catch (ex) {
            console.log('ERROR! BillingDao - getAllBillingDataByShopNames threw an exception', ex);
            return { success: false };
        }
    }
    async getAllBillingDataByMonthYears(monthYears) {
        try {
            const billingDataArray = await Models.billing.findAll({ where: { monthYear: monthYears }, logging: false });
            const billingData = billingDataArray.map((accessToken) => accessToken.dataValues);
            return { success: true, billingData };
        }
        catch (ex) {
            console.log('ERROR! BillingDao - getAllBillingDataByMonthYears threw an exception', ex);
            return { success: false };
        }
    }
}
exports.BillingDao = BillingDao;
//# sourceMappingURL=BillingDao.js.map