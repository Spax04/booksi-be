"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.azureTokenValidator = void 0;
const azureTokenValidator = async (ctx, next) => {
    const azureToken = ctx.get('AAT');
    console.log('azureTokenValidator - azureToken', azureToken);
    if (azureToken == process.env.AAT) {
        return await next();
    }
    console.log('ERROR! azureTokenValidator - failure during token validation', { azureToken });
    ctx.status = 401;
    ctx.body = 'azr: forbidden - bad token';
};
exports.azureTokenValidator = azureTokenValidator;
//# sourceMappingURL=azureTokenValidator.js.map