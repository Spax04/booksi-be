"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactUs = exports.SupportController = void 0;
const bodyParser = require("koa-bodyparser");
const SupportService_1 = require("./SupportService");
const SupportController = (router) => {
    router.post('/support/contact', bodyParser(), exports.contactUs);
};
exports.SupportController = SupportController;
const contactUs = async (ctx) => {
    try {
        const { email, subject, message, payload } = ctx.request.body;
        const { success, msg } = await new SupportService_1.SupportService().contactUs(email, subject, message, payload);
        ctx.body = JSON.stringify({ success, msg });
        if (success) {
            ctx.status = 200;
        }
        else {
            ctx.status = 500;
        }
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'enforceRetention exception' });
        ctx.status = 200;
    }
};
exports.contactUs = contactUs;
//# sourceMappingURL=SupportController.js.map