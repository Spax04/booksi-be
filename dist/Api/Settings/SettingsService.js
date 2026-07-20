"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsService = void 0;
const PreferencesDao_1 = require("../../dao/PreferencesDao");
const UserDao_1 = require("../../dao/UserDao");
class SettingsService {
    async getShopSettings(shopName) {
        try {
            const { success, settings } = await new PreferencesDao_1.PreferencesDao().getSettingsByShopName(shopName);
            if (!success) {
                return { success: false, msg: 'getSettingsByShopName failed' };
            }
            return { success: true, msg: 'getShopSettings OK', settings };
        }
        catch (ex) {
            console.log('ERROR! getShopSettings threw an exception:', ex);
            return { success: false, msg: 'getShopSettings failed' };
        }
    }
    async updateShopSettings(shopName, settings) {
        try {
            // TODO validate settings object and apply defaults where missing specifications
            const { success } = await new PreferencesDao_1.PreferencesDao().updateSettingsByShopName(shopName, settings);
            if (!success) {
                return { success: false, msg: 'updateSettingsByShopName failed' };
            }
            return { success: true, msg: 'shop settings updated successfully' }; // update was successful
        }
        catch (ex) {
            console.log('ERROR! updateShopSettings threw an exception:', ex);
            return { success: false, msg: 'updateShopSettings failed' };
        }
    }
    async updateShopIntegrations(shopName, integrations) {
        try {
            // TODO validate integrations object and apply defaults where missing specifications
            const { success } = await new PreferencesDao_1.PreferencesDao().updateIntegrationsByShopName(shopName, integrations);
            if (!success) {
                return { success: false, msg: 'updateShopIntegrations failed' };
            }
            return { success: true, msg: 'shop integrations updated successfully' }; // update was successful
        }
        catch (ex) {
            console.log('ERROR! updateShopIntegrations threw an exception:', ex);
            return { success: false, msg: 'updateShopIntegrations failed' };
        }
    }
    async updateUserPhone(email, phone) {
        try {
            // TODO validate settings object and apply defaults where missing specifications
            const { success } = await new UserDao_1.UserDao().updateUserPhoneByEmail(email, phone);
            if (!success) {
                return { success: false, msg: 'updateSettingsByShopName failed' };
            }
            return { success: true, msg: 'shop settings updated successfully' }; // update was successful
        }
        catch (ex) {
            console.log('ERROR! updateShopSettings threw an exception:', ex);
            return { success: false, msg: 'updateShopSettings failed' };
        }
    }
    async updateEmployeePermissions(shopName, permissions) {
        try {
            // TODO validate settings object and apply defaults where missing specifications
            const { success } = await new PreferencesDao_1.PreferencesDao().updateEmployeePermissionsByShopName(shopName, permissions);
            if (!success) {
                return { success: false, msg: 'updateEmployeePermissions failed' };
            }
            return { success: true, msg: 'shop permissions updated successfully' }; // update was successful
        }
        catch (ex) {
            console.log('ERROR! updateEmployeePermissions threw an exception:', ex);
            return { success: false, msg: 'updateEmployeePermissions failed' };
        }
    }
    async updateManagerPermissions(shopName, permissions) {
        try {
            // TODO validate settings object and apply defaults where missing specifications
            const { success } = await new PreferencesDao_1.PreferencesDao().updateManagerPermissionsByShopName(shopName, permissions);
            if (!success) {
                return { success: false, msg: 'updateManagerPermissions failed' };
            }
            return { success: true, msg: 'shop permissions updated successfully' }; // update was successful
        }
        catch (ex) {
            console.log('ERROR! updateManagerPermissions threw an exception:', ex);
            return { success: false, msg: 'updateManagerPermissions failed' };
        }
    }
    async updateAdminPermissions(shopName, permissions) {
        try {
            // TODO validate settings object and apply defaults where missing specifications
            const { success } = await new PreferencesDao_1.PreferencesDao().updateAdminPermissionsByShopName(shopName, permissions);
            if (!success) {
                return { success: false, msg: 'updateAdminPermissions failed' };
            }
            return { success: true, msg: 'shop permissions updated successfully' }; // update was successful
        }
        catch (ex) {
            console.log('ERROR! updateAdminPermissions threw an exception:', ex);
            return { success: false, msg: 'updateAdminPermissions failed' };
        }
    }
}
exports.SettingsService = SettingsService;
//# sourceMappingURL=SettingsService.js.map