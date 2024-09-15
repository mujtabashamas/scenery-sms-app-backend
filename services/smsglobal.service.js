const CONSTANTS = require('../constants');

// Import the SDK services you want to use
const SmsGlobal = require('smsglobal-node-sdk');
const config = {
  apiKey: CONSTANTS.SMSGLOBAL_API_KEY,
  apiSecret: CONSTANTS.SMSGLOBAL_API_SECRET,
};

const smsglobal = new SmsGlobal.init(config);

const sendSMS = async (to, message, senderId) => {
  try {
    const payload = {
      origin: senderId,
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

    if (!senderId) {
      return {
        status: false,
        message: "Please provide a valid sender ID",
        result: null
      };
    }

    const response = await smsglobal.smsService.sendSms(payload);
    console.log(response)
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

const sendBatchSMS = async (numbersTo, message, senderId) => {
  try {
    const payload = {
      origin: senderId,
      destinations: numbersTo,
      message: message,
    };

    if (!numbersTo) {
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

    if (!senderId) {
      return {
        status: false,
        message: "Please provide a valid sender ID",
        result: null
      };
    }

    const response = await smsglobal.smsService.sendSms(payload);
    console.log(response)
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
  sendBatchSMS,
  sendOtp,
  getOutgoingSMSList,
  getIncomingSMS,
};