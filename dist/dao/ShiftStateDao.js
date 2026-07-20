"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiftStateDao = void 0;
const { Op } = require('@sequelize/core');
const Models = require('../db/models/');
class ShiftStateDao {
    async getShiftStateByShopAndEmail(shopName, email) {
        try {
            const shiftStateData = await Models.shiftState.findOne({
                where: {
                    shopName,
                    email: { [Op.iLike]: email },
                },
                logging: false
            });
            // tslint:disable-next-line:no-null-keyword
            const shiftState = shiftStateData ? shiftStateData.dataValues : null;
            if (shiftState && shiftState.breaks && shiftState.breaks.length > 0) {
                shiftState.breaks = shiftState.breaks.sort((breakA, breakB) => breakA.index - breakB.index);
            }
            const started = shiftState && shiftState.start && !shiftState.end;
            return { success: true, shiftState, started };
        }
        catch (ex) {
            console.log('ERROR! getShiftStateByShopAndEmail threw an exception:', ex);
            return { success: false };
        }
    }
    async updateShiftStateByShopNameAndEmail(shopName, email, updateData) {
        try {
            await Models.shiftState.update(updateData, {
                where: {
                    shopName,
                    email: { [Op.iLike]: email },
                },
                logging: false
            });
            return { success: true };
        }
        catch (ex) {
            console.log('ERROR! updateShiftStateByShopNameAndEmail threw an exception:', ex);
            return { success: false };
        }
    }
    async createTestRecord(shopName, email, stateData) {
        try {
            await Models.shiftState.create({ shopName, email, ...stateData }, {
                logging: false
            });
            return { success: true };
        }
        catch (ex) {
            console.log('ERROR! ShiftStateDao - createTestRecord threw an exception:', ex);
            return { success: false };
        }
    }
}
exports.ShiftStateDao = ShiftStateDao;
//# sourceMappingURL=ShiftStateDao.js.map