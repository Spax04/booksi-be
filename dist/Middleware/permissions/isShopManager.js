"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isShopManager = void 0;
const isShopManager = async (ctx, next) => {
    try {
        const { permissions, email } = ctx.mmtoken;
        const { permissionLevel } = permissions;
        if (permissionLevel != 'Manager' && permissionLevel != 'Admin') {
            console.log('WARNING! isShopManager - a request was made by an unauthorized personnel', { mmtoken: ctx.mmtoken });
            ctx.status = 401;
            ctx.body = 'imgr: forbidden - unauthorized';
            return;
        }
        else {
            return await next();
        }
    }
    catch (ex) { // exception for some reason - reject.
        console.log('ERROR! isShopManager - an exception was thrown during admin validation', { mmtoken: ctx.mmtoken, ex });
        ctx.status = 401;
        ctx.body = 'imgr: forbidden - unauthorized';
    }
};
exports.isShopManager = isShopManager;
//# sourceMappingURL=isShopManager.js.map