"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tradeDeclinedEmailPugPath = exports.tradeDeclinedEmailDefaultOptions = exports.tradeAcceptedEmailPugPath = exports.tradeAcceptedEmailDefaultOptions = exports.tradeRequestEmailPugPath = exports.tradeRequestEmailDefaultOptions = exports.demandAcceptedEmailPugPath = exports.demandAcceptedEmailDefaultOptions = exports.demandRaisedEmailPugPath = exports.demandRaisedEmailDefaultOptions = exports.timeoffRequestDeclinedEmailPugPath = exports.timeoffRequestDeclinedEmailDefaultOptions = exports.timeoffRequestApprovedEmailPugPath = exports.timeoffRequestApprovedEmailDefaultOptions = exports.timeoffRequestReceivedEmailPugPath = exports.timeoffRequestReceivedEmailDefaultOptions = exports.timeoffRequestEmailPugPath = exports.timeoffRequestEmailDefaultOptions = exports.schedulesPublishedEmailPugPath = exports.schedulesPublishedEmailDefaultOptions = exports.postInstallationEmailPugPath = exports.postInstallationEmailDefaultOptions = exports.notifyTasklistAssignedEmailPugPath = exports.notifyTasklistAssignedEmailDefaultOptions = exports.inviteStaffEmailPugPath = exports.inviteStaffEmailDefaultOptions = exports.resetEmailPugPath = exports.resetEmailDefaultOptions = exports.defaultPugVariables = void 0;
// common defaults
exports.defaultPugVariables = {
    promotionalSite: 'managematereactdev.z13.web.core.windows.net/',
    appName: 'ManageMate',
    tutorialsLink: process.env.FRONTEND_BASE_DOMAIN + '/help', // TODO must put real link here
    serviceEmail: 'support@managemate.org' // support email to contact us
};
// Reset Password Email
exports.resetEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME,
    subject: 'Reset Your ManageMate Password'
};
exports.resetEmailPugPath = 'Api/Mailing/EmailTemplates/resetPassword.pug';
// Invite Staff / Employee Email
exports.inviteStaffEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME,
    subject: 'Invitation to collaborate on ManageMate'
};
exports.inviteStaffEmailPugPath = 'Api/Mailing/EmailTemplates/staffInvite.pug';
// Notify tasklist assigned Email
exports.notifyTasklistAssignedEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME,
    subject: 'You have been assigned tasks'
};
exports.notifyTasklistAssignedEmailPugPath = 'Api/Mailing/EmailTemplates/tasklistAssigned.pug';
// Post installation email
exports.postInstallationEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME,
    subject: 'A Warm Welcome from ManageMate\'s CEO!'
};
exports.postInstallationEmailPugPath = 'Api/Mailing/EmailTemplates/postInstallation.pug';
// Schedules
exports.schedulesPublishedEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.schedulesPublishedEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/schedulesPublished.pug';
// Timeoff Request
exports.timeoffRequestEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.timeoffRequestEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/timeoffRequest.pug';
// Timeoff Request Received
exports.timeoffRequestReceivedEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.timeoffRequestReceivedEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/timeoffRequestReceived.pug';
// Timeoff Request Approved
exports.timeoffRequestApprovedEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.timeoffRequestApprovedEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/timeoffRequestApproved.pug';
// Timeoff Request Declined
exports.timeoffRequestDeclinedEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.timeoffRequestDeclinedEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/timeoffRequestDeclined.pug';
// Demand Raised
exports.demandRaisedEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.demandRaisedEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/demandRaised.pug';
// Demand Accepted
exports.demandAcceptedEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.demandAcceptedEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/demandAccepted.pug';
// Trade Request
exports.tradeRequestEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.tradeRequestEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/tradeRequest.pug';
// Trade Accepted
exports.tradeAcceptedEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.tradeAcceptedEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/tradeAccepted.pug';
// Trade Declined
exports.tradeDeclinedEmailDefaultOptions = {
    from: process.env.INFO_EMAIL_USERNAME
};
exports.tradeDeclinedEmailPugPath = 'Api/Mailing/EmailTemplates/Schedules/tradeDeclined.pug';
//# sourceMappingURL=emailDefaults.js.map