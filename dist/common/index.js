"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logInspect = exports.roundHalf = exports.safeParseInt = exports.safeParseFloat = exports.toFixedFloat = exports.toFixedString = exports.explodeStandardNameComponents = exports.getDateRangeMoment = exports.getDateRangeMomentForCurrentYear = exports.getDateRangeMomentOrCurrentMonth = exports.hashString = exports.decodeToken = exports.createToken = exports.salaryMonthDifference = exports.sanitizeCSVString = exports.cleanArray = exports.clean = void 0;
const _ = require('lodash');
const JWT = require('jwt-simple');
const moment = require('moment-timezone');
const forge = require('node-forge');
const util = require('util');
const clean = (obj) => {
    for (const propName in obj) {
        if (obj[propName] === null || obj[propName] === undefined || obj[propName] === '' || obj[propName] === 'null' || obj[propName] == 'Invalid date') {
            delete obj[propName];
        }
        if (obj[propName] === 'NaN') {
            obj[propName] = 0;
        }
    }
    return obj;
};
exports.clean = clean;
const cleanArray = (objArray) => {
    const cleaned = [];
    for (let i = 0; i < objArray.length; i++) {
        const obj = objArray[i];
        for (const propName in obj) {
            if (obj[propName] === null || obj[propName] === undefined || obj[propName] === '' || obj[propName] === 'null' || obj[propName] == 'Invalid date') {
                delete obj[propName];
            }
            if (obj[propName] === 'NaN') {
                obj[propName] = 0;
            }
        }
        cleaned.push(obj);
    }
    return cleaned;
};
exports.cleanArray = cleanArray;
const sanitizeCSVString = (csvStringToClean) => {
    let resultCSVString = csvStringToClean;
    resultCSVString = resultCSVString.replace(/undefined/gi, '-');
    resultCSVString = resultCSVString.replace(/null/gi, '-');
    resultCSVString = resultCSVString.replace(/false/gi, '-');
    return resultCSVString;
};
exports.sanitizeCSVString = sanitizeCSVString;
const salaryMonthDifference = (startDate, endDate, timezone) => {
    // try to parse range dates
    const { success: parseDateRangeSuccess, getFromDate, getToDate } = (0, exports.getDateRangeMoment)(startDate, endDate, timezone);
    if (parseDateRangeSuccess) {
        try {
            const resReg = getToDate.diff(getFromDate, 'months', true);
            // return toFixedFloat(resReg, 2); // no longer calculating salary with partial months
            return Math.ceil(resReg); // only calc by full months
        }
        catch (ex) {
            console.log('ERROR! salaryMonthDifference - time formatting threw an exception', ex);
            // tslint:disable-next-line:no-null-keyword
            return 0.0;
        }
    }
    else {
        console.log('ERROR! salaryMonthDifference - getDateRangeMoment - time formatting failed!');
        return 0.0;
    }
};
exports.salaryMonthDifference = salaryMonthDifference;
const createToken = (payload) => {
    return JWT.encode(payload, process.env.APP_SECRET);
};
exports.createToken = createToken;
const decodeToken = (payload) => {
    return JWT.decode(payload, process.env.APP_SECRET);
};
exports.decodeToken = decodeToken;
const hashString = (toHash) => {
    const md = forge.md.sha512.create();
    md.update(toHash);
    return md.digest().toHex();
};
exports.hashString = hashString;
const getDateRangeMomentOrCurrentMonth = (fromDate = 'defaultFromDate', toDate = 'defaultToDate', timezone) => {
    const getFromDate = moment().tz(timezone).startOf('month');
    const getToDate = moment().tz(timezone).endOf('month');
    const dateRange = {
        getFromDate,
        getToDate,
        isDefault: true
    };
    // try to parse range dates
    try {
        if (fromDate != 'defaultFromDate') {
            const fd = moment(fromDate).tz(timezone);
            if (!!fd && fd.isValid()) {
                dateRange.getFromDate = fd;
                dateRange.isDefault = false;
            }
        }
        if (toDate != 'defaultToDate') {
            const td = moment(toDate).tz(timezone);
            if (!!td && td.isValid()) {
                dateRange.getToDate = td;
                dateRange.isDefault = false;
            }
        }
    }
    catch (ex) {
        console.log('ERROR! getDateRangeMomentOrCurrentMonth - time formatting threw an exception', ex);
    }
    return dateRange;
};
exports.getDateRangeMomentOrCurrentMonth = getDateRangeMomentOrCurrentMonth;
const getDateRangeMomentForCurrentYear = (timezone) => {
    const getFromDate = moment().tz(timezone).startOf('year');
    const getToDate = moment().tz(timezone).endOf('year');
    try {
        return { getFromDate, getToDate };
    }
    catch (ex) {
        console.log('ERROR! getDateRangeMomentForCurrentYear - time formatting threw an exception', ex);
    }
};
exports.getDateRangeMomentForCurrentYear = getDateRangeMomentForCurrentYear;
const getDateRangeMoment = (fromDate, toDate, timezone) => {
    try {
        const getFromDate = moment(fromDate).tz(timezone);
        const getToDate = moment(toDate).tz(timezone);
        if (getFromDate == 'Invalid date' || !getFromDate.isValid() || getToDate == 'Invalid date' || !getToDate.isValid()) {
            return { success: false };
        }
        return { success: true, getFromDate, getToDate };
    }
    catch (ex) {
        console.log('ERROR! getDateRangeMoment - time formatting threw an exception', ex);
        return { success: false };
    }
};
exports.getDateRangeMoment = getDateRangeMoment;
const explodeStandardNameComponents = (name) => {
    let employeeFirstName = '';
    let employeeLastName = '';
    let employeeInitials = '';
    const arr = name ? name.split(' ') : [];
    if (arr.length > 1) {
        employeeFirstName = arr[0];
        employeeLastName = arr[1];
        employeeInitials = arr[0].substring(0, 1) + arr[1].substring(0, 1);
    }
    else if (arr.length === 1) {
        employeeFirstName = arr[0];
        employeeInitials = arr[0].substring(0, 1);
    }
    return ({ firstName: employeeFirstName, lastName: employeeLastName, initials: employeeInitials });
};
exports.explodeStandardNameComponents = explodeStandardNameComponents;
const toFixedString = (numberToFixed, afterDecimal = 3) => {
    let keepAfterDecimal = afterDecimal;
    let numberString = String(numberToFixed);
    let decimalIndex = numberString.indexOf('.');
    if (decimalIndex == -1) {
        numberString += '.000';
        keepAfterDecimal = keepAfterDecimal > 3 ? 3 : keepAfterDecimal;
        decimalIndex = numberString.indexOf('.');
    }
    return numberString.substring(0, decimalIndex + keepAfterDecimal + 1);
};
exports.toFixedString = toFixedString;
const toFixedFloat = (numberToFixed, afterDecimal = 3) => (0, exports.safeParseFloat)((0, exports.toFixedString)(numberToFixed, afterDecimal));
exports.toFixedFloat = toFixedFloat;
const safeParseFloat = (numberToParse, defaultValue = 0.0) => {
    const parsed = parseFloat(numberToParse);
    return isNaN(parsed) ? defaultValue : parsed;
};
exports.safeParseFloat = safeParseFloat;
const safeParseInt = (numberToParse, defaultValue = 0) => {
    const parsed = parseInt(numberToParse);
    return isNaN(parsed) ? defaultValue : parsed;
};
exports.safeParseInt = safeParseInt;
const roundHalf = (numberToRound) => {
    return Math.round(numberToRound * 2) / 2;
};
exports.roundHalf = roundHalf;
const logInspect = (inspectInput = undefined, logInput = 'Log Inspect:') => {
    console.log(logInput);
    if (inspectInput) {
        // tslint:disable-next-line:no-null-keyword
        console.log(util.inspect(inspectInput, false, null, true));
    }
};
exports.logInspect = logInspect;
module.exports = {
    clean: exports.clean,
    cleanArray: exports.cleanArray,
    sanitizeCSVString: exports.sanitizeCSVString,
    salaryMonthDifference: exports.salaryMonthDifference,
    createToken: exports.createToken,
    decodeToken: exports.decodeToken,
    hashString: exports.hashString,
    getDateRangeMoment: exports.getDateRangeMoment,
    getDateRangeMomentOrCurrentMonth: exports.getDateRangeMomentOrCurrentMonth,
    explodeStandardNameComponents: exports.explodeStandardNameComponents,
    safeParseInt: exports.safeParseInt,
    safeParseFloat: exports.safeParseFloat,
    toFixedString: exports.toFixedString,
    toFixedFloat: exports.toFixedFloat,
    roundHalf: exports.roundHalf,
    logInspect: exports.logInspect
};
//# sourceMappingURL=index.js.map