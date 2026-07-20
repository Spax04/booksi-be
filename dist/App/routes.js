"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminRoutes = exports.publicRoutes = exports.routes = void 0;
const router_1 = __importDefault(require("@koa/router"));
const Controllers_1 = require("../Api/Controllers");
const router = new router_1.default();
const publicRouter = new router_1.default();
const adminRouter = new router_1.default();
// Base route, redirect to front login
publicRouter.get('/', async (ctx) => {
    console.log('WARNING - GET TO ROOT - REDIRECTING TO LOGIN', {
        method: ctx.request.method || 'undefined',
        url: ctx.request.url || 'undefined',
        query: ctx.request.query || 'undefined',
        body: ctx.request.body || 'undefined',
        headers: ctx.request.headers || 'undefined',
        redirectedTo: process.env.FRONTEND_BASE_DOMAIN || 'undefined'
    });
    ctx.redirect(process.env.FRONTEND_BASE_DOMAIN);
});
// Basic health check
publicRouter.get('/health', async (ctx) => {
    ctx.body = 'OK';
    ctx.status = 200;
});
publicRouter.get('/admin/host/ping', async (ctx) => {
    ctx.body = 'OK';
    ctx.status = 200;
});
publicRouter.post('/admin/host/ping', async (ctx) => {
    ctx.body = 'OK';
    ctx.status = 200;
});
publicRouter.get('/admin/host/status', async (ctx) => {
    ctx.body = 'OK';
    ctx.status = 200;
});
publicRouter.get('/health_env', async (ctx) => {
    ctx.body = process.env.NODE_ENV;
    ctx.status = 200;
});
publicRouter.get('/p_env', async (ctx) => {
    ctx.body = JSON.stringify(process.env);
    ctx.status = 200;
});
publicRouter.get('/robots(.*)', async (ctx) => {
    ctx.body = 'OK';
    ctx.status = 200;
});
// publicRouter.get('/favicon.ico', async ctx => {
//   ctx.body = process.env.NODE_ENV;
//   ctx.status = 200;
// });
(0, Controllers_1.LoadControllers)(router);
(0, Controllers_1.LoadPublicControllers)(publicRouter);
(0, Controllers_1.LoadAdminControllers)(adminRouter);
exports.routes = router;
exports.publicRoutes = publicRouter;
exports.adminRoutes = adminRouter;
//# sourceMappingURL=routes.js.map