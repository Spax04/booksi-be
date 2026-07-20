"use strict";
// custom env variables setup
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.server = void 0;
const customEnv = require('custom-env');
const path = require('path');
customEnv.env(process.env.NODE_ENV, 'env');
const i18n = require('i18n');
console.log('dddd', path.join(__dirname, '..', 'Api', 'Mailing', 'locales'));
i18n.configure({
    locales: ['en', 'es'],
    directory: path.join(__dirname, '..', 'Api', 'Mailing', 'locales'),
});
// azure app insights setup
if (process.env.NODE_ENV == 'development' || process.env.NODE_ENV == 'production') {
    const appInsights = require('applicationinsights');
    appInsights.setup(process.env.APPINSIGHTS_INSTRUMENTATIONKEY || process.env.APP_INSIGHTS_KEY).setAutoCollectConsole(true, true).start();
}
// logging middleware
const blackList = ['/health', '/admin/host/ping'];
// const logCtx = async (ctx: any, next: any) => {
//   const userAgent = ctx.request.headers['user-agent'];
//   const isFromEnv = userAgent.includes('ElasticScaleControllerExtension') || userAgent.includes('HostnameSyncPinger') || userAgent.includes('AlwaysOn');
//   if (blackList.includes(ctx.request.url) || isFromEnv) {return await next(); }
//   console.log('logCtx method & URL: ', ctx.request.method, ctx.request.url, '\nlogCtx query: ', ctx.request.query, '\nlogCtx reqBody: ', ctx.request.body, '\nlogCtx reqHeaders: ', ctx.request.headers);
//   await next();
// };
const cors = require('@koa/cors');
const bodyParser = require('koa-bodyparser');
const responseTime = require('koa-response-time');
const helmet = require('koa-helmet');
const session = require('koa-session');
const sessionConfig_1 = require("./sessionConfig");
const routes_1 = require("./routes");
const preFlightInterceptor_1 = require("../Middleware/preFlightInterceptor");
// import { posInterceptor } from '../Middleware/posInterceptor';
const shopifyInterceptor_1 = require("../Middleware/shopifyInterceptor");
const addHeaders_1 = require("../Middleware/addHeaders");
const koa_1 = __importDefault(require("koa"));
const tokenExtractor_1 = require("../Middleware/token/tokenExtractor");
const tokenValidator_1 = require("../Middleware/token/tokenValidator");
const tokenAuthenticator_1 = require("../Middleware/token/tokenAuthenticator");
const tokenAdminAuthenticator_1 = require("../Middleware/token/tokenAdminAuthenticator");
const bodyEncryptor_1 = require("../Middleware/encryption/bodyEncryptor");
const bodyDecryptor_1 = require("../Middleware/encryption/bodyDecryptor");
// server setup
const app = new koa_1.default();
app.use(cors());
app.use(bodyParser({ jsonLimit: '50mb' }));
//app.use(logCtx);
app.use(responseTime({ hrtime: true }));
app.keys = [process.env.APP_SECRET];
app.use(session(sessionConfig_1.sessionConfig, app));
app.use(preFlightInterceptor_1.preflightInterceptor);
app.use(shopifyInterceptor_1.shopifyInterceptor);
app.use(addHeaders_1.addHeaders);
app.use(routes_1.publicRoutes.routes());
app.use(bodyDecryptor_1.bodyDecryptor);
app.use(tokenExtractor_1.tokenExtractor);
app.use(tokenValidator_1.tokenValidator);
app.use(tokenAuthenticator_1.tokenAuthenticator);
app.use(bodyEncryptor_1.bodyEncryptor);
app.use(routes_1.routes.routes());
app.use(tokenAdminAuthenticator_1.tokenAdminAuthenticator);
app.use(routes_1.adminRoutes.routes());
app.use(helmet());
app.use(i18n.init);
// util data in use now
// const asyncFunc = async () => {
//   try {
//
//   } catch (ex) {
//     console.log('asyncFunc threw an exception:', ex);
//   }
// };
// asyncFunc();
exports.server = app.listen(process.env.PORT || 3000);
console.log(`Server running on port ${process.env.PORT || 3000}`);
//# sourceMappingURL=app.js.map