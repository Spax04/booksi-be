const _ = require('lodash');
const JWT = require('jwt-simple');
const moment = require('moment-timezone');
const forge = require('node-forge');
const util = require('util');

export const clean = (obj: any) => {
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

export const cleanArray = (objArray: any[]) => {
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

export const sanitizeCSVString = (csvStringToClean: string) => {
  let resultCSVString = csvStringToClean;
  resultCSVString = resultCSVString.replace(/undefined/gi, '-');
  resultCSVString = resultCSVString.replace(/null/gi, '-');
  resultCSVString = resultCSVString.replace(/false/gi, '-');
  return resultCSVString;
};

export const createToken = (payload: any): string => {
  return JWT.encode(payload, process.env.APP_SECRET);
};

export const decodeToken = (payload: any) => {
  return JWT.decode(payload, process.env.APP_SECRET);
};

export const hashString = (toHash: string) => {
  const md = forge.md.sha512.create();
  md.update(toHash);
  return md.digest().toHex();
};

export const toFixedString = (numberToFixed: any, afterDecimal: number = 3): string => {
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

export const toFixedFloat = (numberToFixed: any, afterDecimal: number = 3) => safeParseFloat(toFixedString(numberToFixed, afterDecimal));

export const safeParseFloat = (numberToParse: string, defaultValue: number = 0.0): number => {
  const parsed = parseFloat(numberToParse);
  return isNaN(parsed) ? defaultValue : parsed;
};

export const safeParseInt = (numberToParse: string, defaultValue: number = 0): number => {
  const parsed = parseInt(numberToParse);
  return isNaN(parsed) ? defaultValue : parsed;
};

export const roundHalf = (numberToRound: number) => {
  return Math.round(numberToRound * 2) / 2;
};

export const logInspect = (inspectInput: any = undefined, logInput: string = 'Log Inspect:') => {
  console.log(logInput);
  if (inspectInput) {
    // tslint:disable-next-line:no-null-keyword
    console.log(util.inspect(inspectInput, false, null, true));
  }
};

module.exports = {
  clean,
  cleanArray,
  sanitizeCSVString,
  createToken,
  decodeToken,
  hashString,
  safeParseInt,
  safeParseFloat,
  toFixedString,
  toFixedFloat,
  roundHalf,
  logInspect
};
