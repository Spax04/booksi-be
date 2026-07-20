"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadLocations = exports.getCurrencies = exports.feedbackReceived = exports.setDefaultShop = exports.updateUser = exports.getLocations = exports.getDepartments = exports.getPositions = exports.getData = exports.getShop = exports.CommonController = void 0;
const bodyParser = require("koa-bodyparser");
const CommonService_1 = require("./CommonService");
const currencies_1 = require("../../common/currencies");
const CommonController = (router) => {
    // Common
    router.post('/common/data', bodyParser(), exports.getData);
    router.post('/common/positions', bodyParser(), exports.getPositions);
    router.post('/common/currencies', bodyParser(), exports.getCurrencies);
    router.post('/common/departments', bodyParser(), exports.getDepartments);
    router.post('/common/update_user', bodyParser(), exports.updateUser);
    router.post('/common/set_default_shop', bodyParser(), exports.setDefaultShop);
    router.post('/common/load_locations', bodyParser(), exports.loadLocations);
    router.post('/common/locations', bodyParser(), exports.getLocations);
    router.post('/common/feedback', bodyParser(), exports.feedbackReceived);
    router.post('/common/get_shop', bodyParser(), exports.getShop);
};
exports.CommonController = CommonController;
const getShop = async (ctx) => {
    const { email, shopName } = ctx.request.body;
    try {
        const { success, msg, shop, personnel, newToken } = await new CommonService_1.CommonService().getShop(email, shopName, ctx.mmtoken);
        if (success) {
            ctx.body = JSON.stringify({ success, msg, shop, personnel, newToken });
            ctx.status = 200;
        }
        else {
            ctx.body = JSON.stringify({ success, msg });
            ctx.status = 500;
        }
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, msg: 'server error' });
        ctx.status = 500;
    }
};
exports.getShop = getShop;
const getData = async (ctx) => {
    const { shopName } = ctx.request.body;
    try {
        const categories = await new CommonService_1.CommonService().getGeneralData(shopName);
        // console.log('categories', categories);
        if (!!categories) {
            ctx.body = JSON.stringify({ success: true, data: { categories } });
            ctx.status = 200;
        }
        else {
            ctx.body = JSON.stringify({ success: false, data: {}, msg: 'server/db exception' });
            ctx.status = 500;
        }
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.getData = getData;
const getPositions = async (ctx) => {
    const { shopName } = ctx.request.body;
    try {
        const positions = await new CommonService_1.CommonService().getPositions(shopName);
        // console.log('positions', positions);
        if (!!positions) {
            ctx.body = JSON.stringify(positions);
            ctx.status = 200;
        }
        else {
            ctx.body = JSON.stringify({ success: false, data: {}, msg: 'server/db exception' });
            ctx.status = 500;
        }
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.getPositions = getPositions;
const getDepartments = async (ctx) => {
    const { shopName } = ctx.request.body;
    try {
        const departments = await new CommonService_1.CommonService().getDepartments(shopName);
        // console.log('departments', departments);
        if (!!departments) {
            ctx.body = JSON.stringify(departments);
            ctx.status = 200;
        }
        else {
            ctx.body = JSON.stringify({ success: false, data: {}, msg: 'server/db exception' });
            ctx.status = 500;
        }
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.getDepartments = getDepartments;
const getLocations = async (ctx) => {
    const { shopName } = ctx.request.body;
    try {
        const locationsResult = await new CommonService_1.CommonService().getLocationsData(shopName);
        ctx.body = JSON.stringify(locationsResult);
        if (locationsResult.success) {
            ctx.status = 200;
        }
        else {
            ctx.status = 500;
        }
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'getShopLocations failed' });
        ctx.status = 500;
    }
};
exports.getLocations = getLocations;
const updateUser = async (ctx) => {
    const { email, userData } = ctx.request.body;
    try {
        const { success, msg } = await new CommonService_1.CommonService().updateUserData(email, userData);
        // console.log('updateResult', updateResult);
        if (success) {
            ctx.body = JSON.stringify({ success, msg });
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
exports.updateUser = updateUser;
const setDefaultShop = async (ctx) => {
    const { shopName, email } = ctx.request.body;
    try {
        const { success, msg } = await new CommonService_1.CommonService().updateDefaultShop(email, shopName);
        // console.log('updateResult', updateResult);
        if (success) {
            ctx.body = JSON.stringify({ success, msg });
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
exports.setDefaultShop = setDefaultShop;
const feedbackReceived = async (ctx) => {
    const { shopName, email, userName, rating, message } = ctx.request.body;
    try {
        const { success, msg } = await new CommonService_1.CommonService().feedbackReceived(shopName, email, userName, rating, message);
        // console.log('updateResult', updateResult);
        if (success) {
            ctx.body = JSON.stringify({ success, msg });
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
exports.feedbackReceived = feedbackReceived;
const getCurrencies = async (ctx) => {
    try {
        ctx.body = JSON.stringify({ success: true, data: { currencies: currencies_1.allCurrencies } });
        ctx.status = 200;
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.getCurrencies = getCurrencies;
const loadLocations = async (ctx) => {
    const { shopName } = ctx.request.body;
    try {
        const shopLocations = await new CommonService_1.CommonService().refreshShopLocations(shopName);
        // console.log('shopLocations', shopLocations);
        if (!!shopLocations) {
            ctx.body = JSON.stringify(shopLocations);
            ctx.status = 200;
        }
        else {
            ctx.body = JSON.stringify({ success: false, data: {}, msg: 'server/db exception' });
            ctx.status = 500;
        }
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'db exception' });
        ctx.status = 500;
    }
};
exports.loadLocations = loadLocations;
//# sourceMappingURL=CommonController.js.map