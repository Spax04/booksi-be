"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportService = void 0;
const DiscordService_1 = require("../Discord/DiscordService");
const moment = require('moment-timezone');
const Models = require('../../db/models');
class SupportService {
    async contactUs(email, subject, message, payload) {
        try {
            const submittedAt = moment();
            await new DiscordService_1.DiscordService().sendContactUsToChannel(email, subject, message, payload);
            await Models.contactUs.create({ email, subject, message, payload, submittedAt }, { logging: false });
            return { success: true, msg: 'contactUs OK' };
        }
        catch (ex) {
            console.log(`ERROR! SupportService - contactUs threw an exception! ${ex}`);
            return { success: false, msg: `contactUs failed!` };
        }
    }
}
exports.SupportService = SupportService;
//# sourceMappingURL=SupportService.js.map