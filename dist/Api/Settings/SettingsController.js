"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAdmin = exports.updateManager = exports.updateEmployee = exports.updatePhone = exports.updateIntegrations = exports.updateSettings = exports.getSettings = exports.SettingsController = void 0;
const bodyParser = require("koa-bodyparser");
const SettingsService_1 = require("./SettingsService");
const SettingsController = (router) => {
    router.post('/settings/get', bodyParser(), exports.getSettings);
    router.post('/settings/update_settings', bodyParser(), exports.updateSettings);
    router.post('/settings/update_phone', bodyParser(), exports.updatePhone);
    router.post('/settings/update_employee', bodyParser(), exports.updateEmployee);
    router.post('/settings/update_manager', bodyParser(), exports.updateManager);
    router.post('/settings/update_admin', bodyParser(), exports.updateAdmin);
    router.post('/settings/update_integrations', bodyParser(), exports.updateIntegrations);
};
exports.SettingsController = SettingsController;
const getSettings = async (ctx) => {
    const { shopName } = ctx.request.body;
    try {
        const { success, msg, settings } = await new SettingsService_1.SettingsService().getShopSettings(shopName);
        if (success) {
            ctx.body = JSON.stringify({ success, msg, settings });
            ctx.status = 200;
        }
        else {
            ctx.body = JSON.stringify({ success, msg });
            ctx.status = 500;
        }
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.getSettings = getSettings;
const updateSettings = async (ctx) => {
    const { shopName, settings } = ctx.request.body;
    try {
        const { success, msg } = await new SettingsService_1.SettingsService().updateShopSettings(shopName, settings);
        ctx.body = JSON.stringify({ success, msg });
        ctx.status = success ? 200 : 500;
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.updateSettings = updateSettings;
const updateIntegrations = async (ctx) => {
    const { shopName, integrations } = ctx.request.body;
    try {
        const { success, msg } = await new SettingsService_1.SettingsService().updateShopIntegrations(shopName, integrations);
        ctx.body = JSON.stringify({ success, msg });
        ctx.status = success ? 200 : 500;
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.updateIntegrations = updateIntegrations;
const updatePhone = async (ctx) => {
    const { phone } = ctx.request.body;
    const { email } = ctx.mmtoken;
    try {
        const { success, msg } = await new SettingsService_1.SettingsService().updateUserPhone(email, phone);
        ctx.body = JSON.stringify({ success, msg });
        ctx.status = success ? 200 : 500;
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.updatePhone = updatePhone;
const updateEmployee = async (ctx) => {
    const { shopName, permissions } = ctx.request.body;
    try {
        const { success, msg } = await new SettingsService_1.SettingsService().updateEmployeePermissions(shopName, permissions);
        ctx.body = JSON.stringify({ success, msg });
        ctx.status = success ? 200 : 500;
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.updateEmployee = updateEmployee;
const updateManager = async (ctx) => {
    const { shopName, permissions } = ctx.request.body;
    try {
        const { success, msg } = await new SettingsService_1.SettingsService().updateManagerPermissions(shopName, permissions);
        ctx.body = JSON.stringify({ success, msg });
        ctx.status = success ? 200 : 500;
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.updateManager = updateManager;
const updateAdmin = async (ctx) => {
    const { shopName, permissions } = ctx.request.body;
    try {
        const { success, msg } = await new SettingsService_1.SettingsService().updateAdminPermissions(shopName, permissions);
        ctx.body = JSON.stringify({ success, msg });
        ctx.status = success ? 200 : 500;
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.updateAdmin = updateAdmin;
//# sourceMappingURL=SettingsController.js.map