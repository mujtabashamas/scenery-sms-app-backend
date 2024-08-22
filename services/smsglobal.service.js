const CONSTANTS = require('../constants');

const SMSGLOBAL_API_KEY = CONSTANTS.SMSGLOBAL_API_KEY;
const SMSGLOBAL_API_SECRET = CONSTANTS.SMSGLOBAL_API_SECRET;

const smsglobal = require('smsglobal')(SMSGLOBAL_API_KEY, SMSGLOBAL_API_SECRET);

const sendSMS = async (to, message) => {
  try {
    const payload = {
      origin: CONSTANTS.SMSGLOBAL_NUMBER,
      destination: to,
      message: message,
    };

    if (!to) {
      return {
        status: false,
        message: "Please provide a valid phone number",
        result: null
      };
    }

    if (!message) {
      return {
        status: false,
        message: "Please provide a valid message",
        result: null
      };
    }

    const response = await smsglobal.sms.send(payload);
    if (response?.data?.errors) {
      return {
        status: false,
        message: "Failed to send SMS",
        result: response.data.errors
      };
    }

    return {
      status: true,
      message: "SMS Sent Successfully",
      result: response
    };
  } catch (error) {
    console.log(error);
    return {
      status: false,
      message: "Failed to send SMS",
      result: error
    };
  }
}

const sendOtp = async (to, otp) => {
  try {
    const payload = {
      origin: CONSTANTS.SMSGLOBAL_NUMBER,
      destination: to,
      message: `Your OTP is ${otp}`,
    };

    const response = await smsglobal.otp.send(payload);
    if (response?.data?.errors) {
      return {
        status: false,
        message: "Failed to send SMS",
        result: response.data.errors
      };
    }

    return {
      status: true,
      message: "OTP Sent Successfully",
      result: response
    };
  } catch (error) {
    console.log(error);
    return {
      status: false,
      message: "Failed to send OTP",
      result: error
    };
  }
}

const getOutgoingSMSList = async () => {
  try {
    const response = await smsglobal.sms.getAll();
    if (response?.data?.errors) {
      return {
        status: false,
        message: "Failed to send SMS",
        result: response.data.errors
      };
    }

    return {
      status: true,
      message: "Outgoing SMS List",
      result: response
    };
  } catch (error) {
    console.log(error);
    return {
      status: false,
      message: "Failed to get outgoing SMS list",
      result: error
    };
  }
}

const getIncomingSMS = async (id) => {
  try {
    const response = await smsglobal.sms.get(id);
    if (response?.data?.errors) {
      return {
        status: false,
        message: "Failed to send SMS",
        result: response.data.errors
      };
    }

    return {
      status: true,
      message: "Incoming SMS",
      result: response
    };
  } catch (error) {
    console.log(error);
    return {
      status: false,
      message: "Failed to get incoming SMS",
      result: error
    };
  }
}

module.exports = {
  sendSMS,
  sendOtp,
  getOutgoingSMSList,
  getIncomingSMS,
};