"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrialDaysDao = void 0;
const Models = require('../db/models/');
class TrialDaysDao {
    async getAllShopsTrialDaysForShopNames(shopsNames) {
        try {
            const shopsTrialDaysArray = await Models.trialDays.findAll({
                where: {
                    shopName: shopsNames
                },
                logging: false
            });
            const shopsTrialDays = shopsTrialDaysArray.map((shopTrialDays) => shopTrialDays.dataValues);
            if (shopsTrialDays) {
                return { success: true, shopsTrialDays };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getAllShopsTrialDaysForShopNames threw an exception:', ex);
            return { success: false };
        }
    }
    async getTrialDaysByShopName(shopName) {
        try {
            const trialDays = await Models.trialDays.findOne({ where: { shopName }, logging: false });
            if (trialDays) {
                return { success: true, trialDays };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getTrialDaysByShopName threw an exception:', ex);
            return { success: false };
        }
    }
    async updateTrialDaysLeftByShopName(shopName, trialDaysLeft) {
        try {
            await Models.trialDays.update({ trialDaysLeft }, { where: { shopName }, logging: false });
            return { success: true };
        }
        catch (ex) {
            console.log('ERROR! updateTrialDaysByShopName threw an exception', ex);
            return { success: false };
        }
    }
}
exports.TrialDaysDao = TrialDaysDao;
//# sourceMappingURL=TrialDaysDao.js.map