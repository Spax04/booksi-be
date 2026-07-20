"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommissionTeamsDao = void 0;
const { Op } = require('@sequelize/core');
const Models = require('../db/models/');
class CommissionTeamsDao {
    async getAllCommissionTeamsByShopName(shopName) {
        try {
            const commissionTeamsArray = await Models.commissionTeams.findAll({ where: { shopName }, logging: false });
            const commissionTeams = commissionTeamsArray.map((commissionTeam) => commissionTeam.dataValues);
            return { success: true, commissionTeams };
        }
        catch (ex) {
            console.log('ERROR! CommissionTeamsDao - getAllCommissionTeamsByShopName threw an exception:', ex);
            return { success: false };
        }
    }
    async getCommissionTeamById(teamId) {
        try {
            const commissionTeam = await Models.commissionTeams.findOne({ where: { id: teamId }, logging: false });
            if (commissionTeam) {
                return { success: true, commissionTeam };
            }
            else {
                return { success: false };
            }
        }
        catch (ex) {
            console.log('ERROR! CommissionTeamsDao - getCommissionTeamById threw an exception:', ex);
            return { success: false };
        }
    }
    async getCommissionTeamsByMemberEmails(shopName, memberEmails) {
        try {
            const orConditions = [];
            for (let i = 0; i < memberEmails.length; i++) {
                orConditions.push({ [Op.contains]: [{ email: memberEmails[i] }] });
            }
            const commissionTeamsArray = await Models.commissionTeams.findAll({
                where: {
                    shopName,
                    members: {
                        [Op.or]: orConditions
                    }
                },
                logging: false
            });
            const commissionTeams = commissionTeamsArray.map((commissionTeam) => commissionTeam.dataValues);
            return { success: true, msg: 'getCommissionTeamsByMemberEmails OK', commissionTeams };
        }
        catch (ex) {
            console.log('ERROR! getCommissionTeamsByMemberEmails threw an exception', shopName, memberEmails, ex);
            return { success: false, msg: 'getCommissionTeamsByMemberEmails failed' };
        }
    }
}
exports.CommissionTeamsDao = CommissionTeamsDao;
//# sourceMappingURL=CommissionTeamsDao.js.map