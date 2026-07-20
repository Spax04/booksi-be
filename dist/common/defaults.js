"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminPermissions = exports.defaultNewStaffUserData = exports.installation_defaultOwnerUserData = exports.defaultUserSettings = exports.personnelPermissions = exports.mailRegister_defaultNewStaffPersonnelData = exports.installation_defaultCurrentPersonnelStatus = exports.installation_defaultOwnerPersonnelData = exports.installation_defaultSubscriptionData = void 0;
exports.installation_defaultSubscriptionData = {
    installation: {}, // TODO not sure this is needed
    installationStatus: 'onboarding',
    subscribed: true,
    chargeStatus: 'active',
    inTrial: true,
    pricePerMonth: 0.00,
    nextRefund: 0.00,
    chargePer: 'Employee',
    license: { managemate: true },
    unInstalled: false
};
// default personnel data
exports.installation_defaultOwnerPersonnelData = {
    position: 'Owner',
    department: 'Management',
    permissionLevel: 'Admin',
    status: 'Active',
    paymentAmount: 0.0,
    paymentType: 'Hourly Wage',
    paymentCurrencyId: 2,
    locations: [{ name: 'Back Office', id: 1 }],
    timeoffLimit: 0,
    sickLeaveLimit: 0,
    locale: 'en'
};
exports.installation_defaultCurrentPersonnelStatus = 'inActive';
exports.mailRegister_defaultNewStaffPersonnelData = {
    permissionLevel: 'Employee',
    department: 'Staff',
    position: 'Staff',
    status: 'Pending',
    paymentAmount: 0.0,
    paymentType: 'Hourly Wage',
    paymentCurrencyId: 2,
    locations: [{ name: 'Back Office', id: 1 }],
    shopName: '',
    timeoffLimit: 0,
    sickLeaveLimit: 0,
    locale: 'en'
};
exports.personnelPermissions = ['Employee', 'Manager', 'Admin'];
// default user data
exports.defaultUserSettings = {
    ui: {
        theme: 'light'
    }
};
exports.installation_defaultOwnerUserData = {
    settings: exports.defaultUserSettings
};
exports.defaultNewStaffUserData = {
    settings: exports.defaultUserSettings,
    ownedShops: []
};
// default admin data
exports.adminPermissions = ['cs', 'qa'];
//# sourceMappingURL=defaults.js.map