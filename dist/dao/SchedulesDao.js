"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchedulesDao = void 0;
const common_1 = require("../common");
const { Op } = require('@sequelize/core');
const Models = require('../db/models/');
class SchedulesDao {
    async getScheduleByShopNameAndId(shopName, scheduleId) {
        try {
            const schedule = await Models.schedules.findOne({ where: { shopName, id: scheduleId }, logging: false });
            if (schedule) {
                return { success: true, schedule };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! getScheduleByShopNameAndId threw an exception', ex);
            return { success: false };
        }
    }
    async getSchedulesInDateRangeByShopNameAndEmail(shopName, fromDate, toDate, timezone, email) {
        const { getFromDate, getToDate, isDefault } = (0, common_1.getDateRangeMomentOrCurrentMonth)(fromDate, toDate, timezone);
        try {
            const schedulesArray = await Models.schedules.findAll({
                where: {
                    start: {
                        [Op.between]: [getFromDate, getToDate]
                    },
                    email: { [Op.iLike]: email },
                    shopName
                },
                logging: false
            });
            const schedules = schedulesArray.map((schedule) => schedule.dataValues);
            return { success: true, schedules, isDefault };
        }
        catch (ex) {
            console.log('ERROR! getSchedulesInDateRangeByShopNameAndEmail threw an exception:', ex);
            return { success: false };
        }
    }
    async getSchedulesInDateRangeByShopName(shopName, fromDate, toDate, timezone) {
        const { getFromDate, getToDate, isDefault } = (0, common_1.getDateRangeMomentOrCurrentMonth)(fromDate, toDate, timezone);
        try {
            const schedulesArray = await Models.schedules.findAll({
                where: {
                    start: {
                        [Op.between]: [getFromDate, getToDate]
                    },
                    shopName
                },
                logging: false
            });
            const schedules = schedulesArray.map((schedule) => schedule.dataValues);
            return { success: true, schedules, isDefault };
        }
        catch (ex) {
            console.log('ERROR! getSchedulesInDateRangeByShopName threw an exception:', ex);
            return { success: false };
        }
    }
    async getSchedulesInDateRangeByShopNameAndLocationIds(shopName, fromDate, toDate, timezone, locationIds) {
        const { getFromDate, getToDate, isDefault } = (0, common_1.getDateRangeMomentOrCurrentMonth)(fromDate, toDate, timezone);
        try {
            const orConditions = [];
            for (let i = 0; i < locationIds.length; i++) {
                orConditions.push({ [Op.contains]: { id: locationIds[i] } });
            }
            const schedulesArray = await Models.schedules.findAll({
                where: {
                    start: {
                        [Op.between]: [getFromDate, getToDate]
                    },
                    location: {
                        [Op.or]: orConditions
                    },
                    shopName
                },
                logging: false
            });
            const schedules = schedulesArray.map((schedule) => schedule.dataValues);
            return { success: true, schedules, isDefault };
        }
        catch (ex) {
            console.log('ERROR! getSchedulesInDateRangeByShopNameAndLocationIds threw an exception:', ex);
            return { success: false };
        }
    }
    async deleteEmployeeShiftsAfter(shopName, email, afterDate) {
        try {
            const rowsAffected = await Models.schedules.destroy({
                where: {
                    start: {
                        [Op.gte]: afterDate
                    },
                    shopName,
                    email: { [Op.iLike]: email }
                },
                logging: false
            });
            return { success: true, msg: 'deleted ' + rowsAffected + ' future schedule shifts for email: ' + email };
        }
        catch (ex) {
            console.log('ERROR! deleteEmployeeShiftsAfter threw an exception:', ex);
            return { success: false };
        }
    }
}
exports.SchedulesDao = SchedulesDao;
//# sourceMappingURL=SchedulesDao.js.map