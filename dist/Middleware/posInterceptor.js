"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.posInterceptor = void 0;
const embeddedRedirectUrl = process.env.EMBEDDED_POS_BASE_DOMAIN;
const posInterceptor = async (ctx, next) => {
    if (String(ctx.request.method) == 'GET') {
        if (isPOSCallbackRoute(ctx.request.url)) {
            console.log('posInterceptor - callback ctx headers', Object.keys(ctx));
            console.log('posInterceptor - callback request headers', Object.keys(ctx.request));
            console.log('posInterceptor - callback request', ctx.request);
            const query = ctx.request.query;
            console.log('posInterceptor - callback request query', query);
            ctx.redirect(embeddedRedirectUrl + ctx.request.url);
        }
    }
    await next();
};
exports.posInterceptor = posInterceptor;
const isPOSCallbackRoute = (url) => {
    return url.includes('/auth/callback') || url.includes('/auth/shopify/callback') || url.includes('/api/auth/callback');
};
//# sourceMappingURL=posInterceptor.js.map