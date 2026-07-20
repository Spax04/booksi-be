"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DorIntegrationDao = void 0;
const common_1 = require("../common");
const Models = require('../db/models/');
class DorIntegrationDao {
    async getDorIntegrationByShopName(shopName) {
        try {
            const dorIntegrationData = await Models.dorIntegration.findOne({ where: { shopName }, logging: false });
            const dorIntegration = dorIntegrationData ? dorIntegrationData.dataValues : undefined;
            return { success: true, msg: 'getDorIntegrationByShopName OK', dorIntegration };
        }
        catch (ex) {
            console.log('ERROR! DorIntegrationDao - getDorIntegrationByShopName threw an exception:', ex);
            return { success: false, msg: 'DorIntegrationDao - getDorIntegrationByShopName failed!' };
        }
    }
    async addDorIntegrationByShopName(shopName, teamId, apiKey) {
        try {
            const dorIntegration = await Models.dorIntegration.upsert({ shopName, teamId, apiKey }, { logging: false });
            if (dorIntegration) {
                return { success: true, msg: 'add dor integration OK', dorIntegration };
            }
            else {
                return { success: false, msg: 'add dor integration failed' };
            }
        }
        catch (ex) {
            console.log('ERROR! addDorIntegrationByShopName threw an exception:', ex);
            return { success: false, msg: 'addDorIntegrationByShopName failed!' };
        }
    }
    async setDorLocationsMapping(shopName, locationsMapping) {
        try {
            await Models.dorIntegration.update({ locationsMapping }, { where: { shopName }, logging: false });
            return { success: true, msg: 'setDorLocationsMapping OK' };
        }
        catch (ex) {
            console.log('ERROR! setDorLocationsMapping threw an exception:', ex);
            return { success: false, msg: 'setDorLocationsMapping failed!' };
        }
    }
    async updateSettingsByShopName(shopName, settings) {
        try {
            const newSettings = { ...(0, common_1.clean)(settings) };
            await Models.preferences.update({ settings: newSettings }, { where: { shopName }, logging: false });
            return { success: true };
        }
        catch (ex) {
            console.log('ERROR! updateSettingsByShopName threw an exception', ex);
            return { success: false };
        }
    }
    async updateIntegrationsByShopName(shopName, integrations) {
        try {
            const newIntegrations = { ...(0, common_1.clean)(integrations) };
            await Models.preferences.update({ integrations: newIntegrations }, { where: { shopName }, logging: false });
            return { success: true };
        }
        catch (ex) {
            console.log('ERROR! updateIntegrationsByShopName threw an exception', ex);
            return { success: false };
        }
    }
}
exports.DorIntegrationDao = DorIntegrationDao;
//# sourceMappingURL=DorIntegrationDao.js.map