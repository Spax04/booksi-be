"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommissionPlansDao = void 0;
const common_1 = require("../common");
const Models = require('../db/models/');
class CommissionPlansDao {
    async getAllCommissionPlansByShopName(shopName) {
        try {
            const commissionPlansArray = await Models.commissionPlans.findAll({ where: { shopName }, logging: false });
            const commissionPlans = commissionPlansArray.map((commissionPlan) => commissionPlan.dataValues);
            return { success: true, commissionPlans };
        }
        catch (ex) {
            console.log('ERROR! CommissionPlansDao - getAllCommissionPlans threw an exception:', ex);
            return { success: false };
        }
    }
    async getCommissionPlanByShopNameAndId(shopName, id) {
        try {
            const commissionPlan = await Models.commissionPlans.findOne({ where: { shopName, id }, logging: false });
            if (commissionPlan) {
                return { success: true, commissionPlan };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! CommissionPlansDao - getCommissionPlansByShopNameAndId threw an exception:', ex);
            return { success: false };
        }
    }
    async updateCommissionPlanByShopNameAndId(shopName, planId, updateData) {
        try {
            await Models.commissionPlans.update({ ...(0, common_1.clean)(updateData) }, { where: { shopName, id: planId }, logging: false });
            return { success: true, msg: 'Successfully updated commission plan' };
        }
        catch (ex) {
            console.log('ERROR! CommissionPlansDao - updateCommissionPlanById threw an exception:', ex);
            return { success: false };
        }
    }
}
exports.CommissionPlansDao = CommissionPlansDao;
//# sourceMappingURL=CommissionPlansDao.js.map