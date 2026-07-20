"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiftsDao = void 0;
const common_1 = require("../common");
const { Op } = require('@sequelize/core');
const Models = require('../db/models/');
class ShiftsDao {
    async getShiftsInDateRangeByEmailAndShop(shopName, fromDate, toDate, timezone, email) {
        const { getFromDate, getToDate } = (0, common_1.getDateRangeMomentOrCurrentMonth)(fromDate, toDate, timezone);
        try {
            const shiftsArray = await Models.shifts.findAll({
                where: {
                    start: {
                        [Op.between]: [getFromDate, getToDate]
                    },
                    end: {
                        // tslint:disable-next-line:no-null-keyword
                        [Op.ne]: null
                    },
                    email: { [Op.iLike]: email },
                    shopName
                },
                logging: false
            });
            const shifts = shiftsArray.map((shift) => shift.dataValues);
            return { success: true, msg: 'get shifts OK', shifts: shifts ? shifts : [] };
        }
        catch (ex) {
            console.log('ERROR! getShiftsInDateRangeByEmailAndShop threw an exception:', ex);
            return { success: false, msg: 'get shifts failed!' };
        }
    }
    async getAllShiftsInDateRangeForShopName(shopName, fromDate, toDate, timezone) {
        const { success: parseDateRangeSuccess, getFromDate, getToDate } = (0, common_1.getDateRangeMoment)(fromDate, toDate, timezone);
        if (!parseDateRangeSuccess) {
            return { success: false };
        }
        try {
            const shiftsArray = await Models.shifts.findAll({
                where: {
                    start: {
                        [Op.between]: [getFromDate, getToDate]
                    },
                    shopName
                },
                logging: false
            });
            const shifts = shiftsArray.map((shift) => shift.dataValues);
            if (shifts) {
                return { success: true, shifts };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getAllShiftsInDateRangeForShopName threw an exception:', ex);
            return { success: false };
        }
    }
    async getAllShiftsInDateRangeForShopNameAndEmails(shopName, fromDate, toDate, timezone, emails) {
        const { success: parseDateRangeSuccess, getFromDate, getToDate } = (0, common_1.getDateRangeMoment)(fromDate, toDate, timezone);
        if (!parseDateRangeSuccess) {
            return { success: false };
        }
        try {
            const shiftsArray = await Models.shifts.findAll({
                where: {
                    start: {
                        [Op.between]: [getFromDate, getToDate]
                    },
                    email: emails,
                    shopName
                },
                logging: false
            });
            const shifts = shiftsArray.map((shift) => shift.dataValues);
            if (shifts) {
                return { success: true, shifts };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getAllShiftsInDateRangeForShopNameAndEmails threw an exception:', ex);
            return { success: false };
        }
    }
    async getShiftById(shiftId) {
        try {
            const shift = await Models.shifts.findOne({
                where: {
                    id: shiftId
                },
                logging: false
            });
            if (shift) {
                return { success: true, shift };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getShiftById threw an exception:', ex);
            return { success: false };
        }
    }
    async getLatestShift(shopName, email) {
        try {
            const shift = await Models.shifts.findOne({
                where: {
                    shopName,
                    email: { [Op.iLike]: email },
                }, order: [['id', 'DESC']],
                logging: false
            });
            if (!shift) {
                return { success: true, msg: 'no shifts yet prbbly', shift };
            }
            else {
                return { success: true, msg: 'getLatestShift OK', shift };
            }
        }
        catch (ex) {
            console.log('ERROR! getLatestShift threw an exception:', ex);
            return { success: false };
        }
    }
    async updateShiftById(shiftId, updateData) {
        try {
            await Models.shifts.update({ ...(0, common_1.clean)(updateData) }, {
                where: {
                    id: shiftId
                },
                logging: false
            });
            return { success: true };
        }
        catch (ex) {
            console.log('ERROR! getShiftById threw an exception:', ex);
            return { success: false };
        }
    }
}
exports.ShiftsDao = ShiftsDao;
//# sourceMappingURL=ShiftsDao.js.map