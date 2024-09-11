const CONSTANTS = require('../constants');

// Import the SDK services you want to use
const SmsGlobal = require('smsglobal-node-sdk');
const config = {
  apiKey: CONSTANTS.SMSGLOBAL_API_KEY,
  apiSecret: CONSTANTS.SMSGLOBAL_API_SECRET,
};

const smsglobal = new SmsGlobal.init(config);

// module.exports = {

// };