"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiscordService = exports.dashboardAggregationUserName = exports.serverNotificationUserName = exports.maintenanceUserName = exports.trialsUserName = void 0;
const axios_1 = __importDefault(require("axios"));
const common_1 = require("../../common");
const StatisticsService_1 = require("../Statistics/StatisticsService");
const fs = require('fs');
const { Webhook } = require('discord-webhook-node');
exports.trialsUserName = 'Daily Trials';
exports.maintenanceUserName = 'DB Maintenance';
exports.serverNotificationUserName = 'Server Notification';
exports.dashboardAggregationUserName = 'Dashboard Aggregation';
class DiscordService {
    // new subscriptions, done mgm
    async sendNewSubscriptionNotificationToDiscordChannel(content, userName = 'New Subscription! 🤘') {
        const requestURL = process.env.DISCORD_CHANNEL_NEW_SUBSCRIPTIONS_P;
        const discordHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            let msgContent = '🥳 New shop subscribed! 🎉' + '\n' +
                '💵💵💵💵💵💵💵💵💵' + '\n' +
                'shop:\t' + content.shopName + '\n' +
                'owner:\t' + content.ownerName + '\n' +
                'email:\t' + content.ownerEmail + '\n' +
                'plan name:\t' + content.planName + '\n' +
                'plan display name:\t' + content.planDisplayName + '\n' +
                'MGM Subscription name:\t' + content.mgmSubscriptionName;
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(requestURL, { username: userName, content: msgContent }, { headers: discordHeaders });
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendNewSubscriptionNotificationToDiscordChannel threw an exception', ex);
        }
    }
    // daily stats, done mgm
    async sendDailyStats(userName = 'Daily Status 🧐') {
        const requestURL = process.env.DISCORD_CHANNEL_DAILY_STATS_P;
        const { success, msg, dailyStats, billingSummary } = await new StatisticsService_1.StatisticsService().getDailyStats();
        if (!success) {
            console.log('ERROR! DiscordService - sendDailyStats failed!', msg);
            return;
        }
        const discordHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            let msgContent = 'General' + '\n' +
                '----------------------' + '\n';
            const generalStats = dailyStats.general;
            for (const key in generalStats) {
                msgContent += '\t' + key + ': ' + generalStats[key] + '\n';
            }
            msgContent +=
                'Trials' + '\n' +
                    '----------------------' + '\n';
            const trialsStats = dailyStats.trials;
            for (const key in trialsStats) {
                msgContent += '\t' + key + ': ' + trialsStats[key] + '\n';
            }
            msgContent +=
                'Subscriptions' + '\n' +
                    '----------------------' + '\n';
            const subscriptionsStats = dailyStats.subscriptions;
            for (const key in subscriptionsStats) {
                msgContent += '\t' + key + ': ' + subscriptionsStats[key] + '\n';
            }
            msgContent +=
                'Monetization' + '\n' +
                    '----------------------' + '\n';
            const monetizationStats = dailyStats.monetization;
            for (const key in monetizationStats) {
                msgContent += '\t' + key + ': ' + monetizationStats[key] + '\n';
            }
            msgContent +=
                'Billing Simulation' + '\n' +
                    '----------------------' + '\n';
            const billingStats = billingSummary;
            for (const key in billingStats) {
                msgContent += '\t' + key + ': ' + billingStats[key] + '\n';
            }
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(requestURL, { username: userName, content: msgContent }, { headers: discordHeaders });
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendDailyStats threw an exception', ex);
        }
    }
    // general text message, done mgm
    async sendGeneralTextNotificationToDiscordChannel(channelURL, msgText, msgObject = {}, userName = undefined) {
        const notificationUserName = userName ? userName : exports.serverNotificationUserName;
        // console.log('sendGeneralTextNotificationToDiscordChannel received', { channelURL, msgText, msgObject, userName});
        const discordMsgHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            let msgContent = msgText + '\n';
            for (const key in msgObject) {
                msgContent += key + '\t' + msgObject[key] + '\n';
            }
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(channelURL, { username: notificationUserName, content: msgContent }, { headers: discordMsgHeaders });
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendGeneralTextNotificationToDiscordChannel threw an exception', ex);
        }
    }
    // general error message, done mgm
    async sendErrorNotificationToDiscordChannel(channelURL, errorMsg, errObject = {}, userName = undefined) {
        const errorUserName = userName ? '‼️ ' + userName + ' ERROR ‼️' : '‼️ERROR ‼️';
        const discordMsgHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            let msgContent = errorMsg + '\n';
            for (const key in errObject) {
                msgContent += key + '\t' + errObject[key] + '\n';
            }
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(channelURL, { username: errorUserName, content: msgContent }, { headers: discordMsgHeaders });
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendErrorNotificationToDiscordChannel threw an exception', ex);
        }
    }
    // trial updates report, done mgm
    async sendDailyTrialUpdateResultsNotificationToDiscordChannel(shopsInTrial, shopsTrialEnded, updateTrialStatusResultCSVString, userName = exports.trialsUserName) {
        const requestURL = process.env.DISCORD_CHANNEL_DAILY_STATS_P;
        const discordMsgHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            fs.writeFile('trialUpdateResults.csv', updateTrialStatusResultCSVString, (err) => {
                if (err) {
                    console.log('err', err);
                }
                console.log('trialUpdateResults.csv is saved.');
            });
            let msgContent = 'Trial Days Update Results' + '\n' +
                '----------------------' + '\n' +
                'Shops in trial:\t' + shopsInTrial + '\n' +
                'Ended Trials:\t' + shopsTrialEnded;
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(requestURL, { username: userName, content: msgContent }, { headers: discordMsgHeaders });
            const hook = new Webhook(process.env.DISCORD_CHANNEL_DAILY_STATS_P);
            hook.setUsername(userName);
            await hook.sendFile('trialUpdateResults.csv');
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendTotalChargedAMountFromDailyTrialUpdateNotificationToDiscordChannel threw an exception', ex);
        }
    }
    // TODO billing report, not done mgm
    async sendBillingResultsNotificationToDiscordChannel(title, billingResultsCSVString, totalChargedShopsAmount, failedChargesCount, byPersonnelCount, totalPersonnelCharged, byPersonnelAmount, byMonthlyFeeCount, byMonthlyFeeAmount, totalChargedAmount, failedOperationsCount, userName = 'Billing Summary 💰') {
        const requestURL = process.env.DISCORD_CHANNEL_MONEYINTHEBAG_P;
        const discordMsgHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            fs.writeFile('billingResults.csv', billingResultsCSVString, (err) => {
                if (err) {
                    console.log('err', err);
                }
                console.log('billingResults.csv is saved.');
            });
            let msgContent = title + '\n' +
                '----------------------' + '\n' +
                'Shops charged by Personnel:\t' + byPersonnelCount + '\n' +
                'Total Personnel charged:\t' + totalPersonnelCharged + '\n' +
                'Total charges by Personnel:\t' + (0, common_1.toFixedString)(byPersonnelAmount, 3) + '\n' +
                'Shops charged by Monthly Fee:\t' + byMonthlyFeeCount + '\n' +
                'Total charges by Monthly Fee:\t' + (0, common_1.toFixedString)(byMonthlyFeeAmount, 3) + '\n' +
                'Shops charged in total:\t' + totalChargedShopsAmount + '\n' +
                'Charged Amount:\t' + (0, common_1.toFixedString)(totalChargedAmount, 3) + '\n' +
                'Failed Charges:\t' + failedChargesCount + '\n' +
                'Failed Calculations:\t' + failedOperationsCount;
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(requestURL, { username: userName, content: msgContent }, { headers: discordMsgHeaders });
            const hook = new Webhook(process.env.DISCORD_CHANNEL_MONEYINTHEBAG_P);
            hook.setUsername(userName);
            await hook.sendFile('billingResults.csv');
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendTotalChargedAMountFromDailyTrialUpdateNotificationToDiscordChannel threw an exception', ex);
        }
    }
    // TODO not done mgm
    async sendTotalChargedAmountMonthlyChargesNotificationToDiscordChannel(byPersonnelCount, totalPersonnelCharged, byPersonnelAmount, byMonthlyFeeCount, byMonthlyFeeAmount, totalChargedShopsAmount, totalChargedAmount, failedChargesCount, userName = 'Monthly Charges 💰') {
        const requestURL = process.env.DISCORD_CHANNEL_MONEYINTHEBAG_P;
        const discordMsgHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            let msgContent = 'Monthly Charges Results' + '\n' +
                '----------------------' + '\n' +
                'Shops charged by Personnel:\t' + byPersonnelCount + '\n' +
                'Total Personnel charged:\t' + totalPersonnelCharged + '\n' +
                'Total charges by Personnel:\t' + byPersonnelAmount.toFixed(3) + '\n' +
                'Shops charged by Monthly Fee:\t' + byMonthlyFeeCount + '\n' +
                'Total charges by Monthly Fee:\t' + byMonthlyFeeAmount.toFixed(3) + '\n' +
                'Shops charged in total:\t' + totalChargedShopsAmount + '\n' +
                'Charged Amount:\t' + totalChargedAmount.toFixed(3) + '\n' +
                // 'Net Amount:\t' + (parseFloat(totalChargedAmount) * 0.8).toFixed(3) + '\n' +
                'Failed Charges:\t' + failedChargesCount;
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(requestURL, { username: userName, content: msgContent }, { headers: discordMsgHeaders });
            const hook = new Webhook(process.env.DISCORD_CHANNEL_MONEYINTHEBAG_P);
            hook.setUsername(userName);
            await hook.sendFile('trialUpdateResultCharges.csv');
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendTotalChargedAMountFromDailyTrialUpdateNotificationToDiscordChannel threw an exception', ex);
        }
    }
    // retention report, done mgm
    async sendEnforceRetentionReport(results, userName = exports.maintenanceUserName) {
        const requestURL = process.env.DISCORD_CHANNEL_UTILS_P;
        const discordMsgHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            let msgContent = `Enforcing Retention - ${process.env.NODE_ENV}` + '\n' +
                '-------------------' + '\n';
            (results || []).forEach((result) => {
                msgContent += `${result.name}: ${result.records}` + '\n';
            });
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(requestURL, { username: userName, content: msgContent }, { headers: discordMsgHeaders });
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendEnforceRetentionReport threw an exception', ex);
        }
    }
    // user feedback, done mgm
    async sendUserFeedbackToChannel(shopName, email, name, rating, message, payload = {}, userName = 'User Feedback') {
        const requestURL = process.env.DISCORD_CHANNEL_USER_FEEDBACK_SUBMISSIONS;
        const discordMsgHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            let msgContent = `New User Feedback` + '\n' +
                '-----------------' + '\n' +
                'Shop: ' + shopName + '\n' +
                'Email: ' + email + '\n' +
                'Name: ' + name + '\n' +
                'Rating: ' + rating + '\n' +
                'Message: ' + message + '\n';
            if (payload) {
                msgContent += 'Payload:' + '\n';
                for (const key in payload) {
                    msgContent += '\t' + key + ': ' + payload[key] + '\n';
                }
            }
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(requestURL, { username: userName, content: msgContent }, { headers: discordMsgHeaders });
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendUserFeedbackToChannel threw an exception', ex);
        }
    }
    // contact us, done mgm
    async sendContactUsToChannel(email, subject, message, payload, userName = 'Contact Us') {
        const requestURL = process.env.DISCORD_CHANNEL_CONTACT_US_SUBMISSIONS;
        const discordMsgHeaders = {
            'Content-Type': 'application/json'
        };
        try {
            let msgContent = `New User Inquiry` + '\n' +
                '-----------------' + '\n' +
                'Email: ' + email + '\n' +
                'Subject: ' + subject + '\n' +
                'Message: ' + message + '\n';
            if (payload) {
                msgContent += 'Payload:' + '\n';
                for (const key in payload) {
                    msgContent += '\t' + key + ': ' + payload[key] + '\n';
                }
            }
            if (process.env.NODE_ENV != 'production') {
                msgContent = '\n\tFROM TEST ENV:\n' + msgContent;
            }
            await axios_1.default.post(requestURL, { username: userName, content: msgContent }, { headers: discordMsgHeaders });
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendContactUsToChannel threw an exception', ex);
        }
    }
    async sendCSVToDiscordChannel(channel, fileName, csvString, userName = 'MGM File Utils') {
        try {
            fs.writeFile(`${fileName}.csv`, csvString, (err) => {
                if (err) {
                    console.log('err', err);
                }
                console.log(`${fileName}.csv is saved.`);
            });
            const discordMsgHeaders = {
                'Content-Type': 'application/json'
            };
            await axios_1.default.post(channel, { username: userName, content: 'file attachment' }, { headers: discordMsgHeaders });
            const hook = new Webhook(channel);
            hook.setUsername(userName);
            await hook.sendFile(`${fileName}.csv`);
        }
        catch (ex) {
            console.log('ERROR! DISCORD - sendCSVToDiscordChannel threw an exception', ex);
        }
    }
}
exports.DiscordService = DiscordService;
//# sourceMappingURL=DiscordService.js.map