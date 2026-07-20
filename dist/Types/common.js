"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractIUserContactFromCtxToken = extractIUserContactFromCtxToken;
exports.extractIPersonnelPermissionsFromCtxToken = extractIPersonnelPermissionsFromCtxToken;
exports.extractUserDataFromCtxToken = extractUserDataFromCtxToken;
function extractIUserContactFromCtxToken(ctx) {
    const token = ctx.mmtoken;
    const { email, userName: name, avatarFile, settings } = token;
    let locale = settings.ui && settings.ui.locale ? settings.ui.locale : 'en';
    locale = settings.locale ? settings.locale : locale;
    return { name, email, avatarFile, locale };
}
function extractIPersonnelPermissionsFromCtxToken(ctx) {
    const token = ctx.mmtoken;
    const { permissions } = token;
    const { permissionLevel, actions, visibility } = permissions;
    return { permissionLevel, actions, visibility };
}
function extractUserDataFromCtxToken(ctx) {
    const token = ctx.mmtoken;
    const { permissions, email, userName: name, avatarFile, settings } = token;
    const { permissionLevel, actions, visibility } = permissions;
    const locale = settings.ui.locale;
    return { name, email, avatarFile, locale, permissionLevel, actions, visibility };
}
//# sourceMappingURL=common.js.map