"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoadPublicControllers = LoadPublicControllers;
exports.LoadControllers = LoadControllers;
exports.LoadAdminControllers = LoadAdminControllers;
const InstallationController_1 = require("./Installation/InstallationController");
const LoginController_1 = require("./Login/LoginController");
const CommonController_1 = require("./Common/CommonController");
const SupportController_1 = require("./Support/SupportController");
const SettingsController_1 = require("./Settings/SettingsController");
//import { AdminController } from './Admin/AdminController';
function LoadPublicControllers(router) {
    (0, SupportController_1.SupportController)(router); // TODO throttle / debounce
    (0, InstallationController_1.InstallationController)(router);
    (0, LoginController_1.LoginController)(router);
}
function LoadControllers(router) {
    (0, CommonController_1.CommonController)(router);
    (0, SettingsController_1.SettingsController)(router);
}
function LoadAdminControllers(router) {
    //AdminController(router);
}
//# sourceMappingURL=Controllers.js.map