"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = exports.setPassword = exports.reset = exports.authenticate = exports.LoginController = void 0;
const bodyParser = require("koa-bodyparser");
const LoginService_1 = require("./LoginService");
const LoginController = (router) => {
    router.post('/login/authenticate', bodyParser(), exports.authenticate);
    router.post('/login/reset', bodyParser(), exports.reset);
    router.post('/login/set_password', bodyParser(), exports.setPassword);
    router.post('/login/register', bodyParser(), exports.register);
};
exports.LoginController = LoginController;
const authenticate = async (ctx) => {
    const { email, password, shopName } = ctx.request.body;
    if (!email || !password) {
        ctx.body = JSON.stringify({ success: false, msg: 'missing parameters' });
        ctx.status = 406;
    }
    else {
        try {
            const { success, msg, status, data } = await new LoginService_1.LoginService().authenticate(email, password, shopName);
            if (success) {
                ctx.body = JSON.stringify({ success, msg, data });
                ctx.status = 200;
            }
            else {
                ctx.body = JSON.stringify({ success, msg });
                if (status) {
                    ctx.status = status;
                }
                else {
                    ctx.status = 500;
                }
            }
        }
        catch (ex) {
            ctx.body = JSON.stringify({ success: false, msg: 'server error' });
            ctx.status = 500;
        }
    }
};
exports.authenticate = authenticate;
const reset = async (ctx) => {
    const { email } = ctx.request.body;
    try {
        const { success, msg } = await new LoginService_1.LoginService().reset(email);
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
        ctx.body = JSON.stringify({ data: { success: false, msg: 'server error' } });
        ctx.status = 500;
    }
};
exports.reset = reset;
const setPassword = async (ctx) => {
    const { resetToken, password } = ctx.request.body;
    try {
        const { success, msg, userEmail } = await new LoginService_1.LoginService().setPassword(resetToken, password);
        if (success) {
            ctx.body = JSON.stringify({ success, msg, userEmail });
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
exports.setPassword = setPassword;
const register = async (ctx) => {
    const { inviteKey, password } = ctx.request.body;
    try {
        const { success, msg, email } = await new LoginService_1.LoginService().register(inviteKey, password);
        if (success) {
            ctx.body = JSON.stringify({ success, msg, email });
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
exports.register = register;
//# sourceMappingURL=LoginController.js.map