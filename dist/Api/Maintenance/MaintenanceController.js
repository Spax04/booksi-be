"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enforceRetention = exports.MaintenanceController = void 0;
const bodyParser = require("koa-bodyparser");
const MaintenanceService_1 = require("./MaintenanceService");
const MaintenanceController = (router) => {
    router.post('/maintenance/enforceRetention', bodyParser(), exports.enforceRetention);
};
exports.MaintenanceController = MaintenanceController;
const enforceRetention = async (ctx) => {
    try {
        const { success: enforceRetentionSuccess, results, msg } = await new MaintenanceService_1.MaintenanceService().enforceRetention();
        if (enforceRetentionSuccess) {
            ctx.body = results;
            ctx.status = 200;
        }
        else {
            ctx.body = msg;
            ctx.status = 200;
        }
    }
    catch (ex) {
        ctx.body = JSON.stringify({ success: false, data: {}, msg: 'enforceRetention exception' });
        ctx.status = 200;
    }
};
exports.enforceRetention = enforceRetention;
//# sourceMappingURL=MaintenanceController.js.map