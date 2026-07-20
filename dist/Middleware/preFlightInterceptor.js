"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.preflightInterceptor = void 0;
const preflightInterceptor = async (ctx, next) => {
    if (ctx.request.method == 'OPTIONS') {
        ctx.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        ctx.set('Access-Control-Allow-Origin', '*');
        const origin = ctx.headers.origin;
        // if (getAllowedOrigins().includes(origin)) {
        //   ctx.set('Access-Control-Allow-Origin', origin);
        // }
        console.log('preflightInterceptor - origin', origin);
        return;
    }
    else {
        return await next();
    }
};
exports.preflightInterceptor = preflightInterceptor;
//# sourceMappingURL=preFlightInterceptor.js.map