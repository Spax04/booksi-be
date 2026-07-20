"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DevService = void 0;
const SubscriptionsDao_1 = require("../dao/SubscriptionsDao");
const common_1 = require("../common");
//import { BillingService } from '../Api/Billing/BillingService';
const moment = require('moment-timezone');
const Models = require('../db/models');
class DevService {
    async getBillingSummary() {
        // get current charges summary
        const { success, subscriptions } = await new SubscriptionsDao_1.SubscriptionsDao().getAllChargeableSubscriptions();
        // logInspect(subscriptions, 'subscriptions to charge');
        const shopNames = subscriptions.map((sub) => sub.shopName);
        const personnelCounts = await Models.personnel.count({ where: { shopName: shopNames }, group: ['shopName'] });
        for (let i = 0; i < personnelCounts.length; i++) {
            const subscription = subscriptions.find((subscription) => subscription.shopName == personnelCounts[i].shopName);
            if (subscription.shopName == 'igold-inc.myshopify.com') {
                personnelCounts[i].count += 10;
            }
            personnelCounts[i].mgmPlan = subscription.subscriptionPlanName;
            personnelCounts[i].pricePerEmployee = subscription.pricePerEmployee;
            personnelCounts[i].billingCap = subscription.billingCap;
            const chargedAmount = personnelCounts[i].count * subscription.pricePerEmployee;
            personnelCounts[i].charged = chargedAmount;
            personnelCounts[i].exceededCap = chargedAmount > subscription.billingCap;
            personnelCounts[i].installedAt = subscription.installedAt;
            const todaysDate = moment();
            const instDate = moment(subscription.installedAt);
            // console.log('todaysDate', todaysDate);
            // console.log('instDate', instDate);
            const daysInstalled = Math.abs(instDate.diff(todaysDate, 'days'));
            // console.log('diff', daysLeftInMonth);
            personnelCounts[i].daysInstalled = daysInstalled;
        }
        (0, common_1.logInspect)(personnelCounts, 'personnelCounts');
        const sum = personnelCounts.reduce((accumulator, object) => accumulator + object.charged, 0.0);
        console.log('subscriptions', subscriptions.length);
        console.log('Total Charges:', sum);
    }
    // async monthlyBillingTestRun() {
    //   const { success: chargeAllShopsSuccess, billingResultsCSVString, msg } = await new BillingService().chargeALLActiveShopsForUpcomingMonth(false);
    //   logInspect(billingResultsCSVString, 'billing csv');
    // }
    async getLinkToReapprovePermissions(shop) {
        // create url to re approve permissions and go back to front
        const approvePermissionsPageUrl = 'https://' + shop +
            '/admin/oauth/authorize' +
            '?client_id=' + process.env.SHOPIFY_API_KEY +
            '&scope=' + process.env.APP_PERMISSION_SCOPES +
            '&state=' + encodeURIComponent('state') +
            '&redirect_uri=' + process.env.FRONTEND_BASE_DOMAIN;
        console.log('approvePermissionsPageUrl', approvePermissionsPageUrl);
        return approvePermissionsPageUrl;
    }
    // async monthlyBillingPerEmployeeTestRun() {
    //   await new BillingService().monthlyChargeAllChargeableShopsPerEmployee(true);
    // }
    async forceMigrateAllPermissionsToCurrentModelByPermissionLevel() {
    }
}
exports.DevService = DevService;
//# sourceMappingURL=DevService.js.map