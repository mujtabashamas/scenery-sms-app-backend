const CONSTANTS = require('../constants');
const smsModel = require('../models/sms.model');
const smsTaskModel = require('../models/smsTask.model');

const { sendSMS, sendBatchSMS } = require('./smsglobal.service');

const sendSingleSmsTask = async (id) => {
  try {
    let smsTask = await smsTaskModel.findById(id);
    if (smsTask) {
      let task = smsTask;

      await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.RUNNING });

      let to = task.clients[0];
      let message = task.message;
      let senderId = task.senderId;

      let sent = await sendSMS(to, message, senderId);
      if (sent.status) {
        await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.COMPLETED, response: sent.result });
      } else {
        await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.FAILED, response: sent.result });
      }
    }

    return true;
  } catch (err) {
    console.log(err);
    return false;
  }
};

const sendBatchSmsTask = async (id) => {
  try {
    let smsTask = await smsTaskModel.findById(id);
    if (smsTask) {
      let task = smsTask;

      await smsTaskModel.updateOne({ _id: task._id }, { result: CONSTANTS.SMS_STATUSES.RUNNING });

      let to = task.clients;
      let message = task.message;
      let senderId = task.senderId;

      let sent = await sendBatchSMS(to, message, senderId);
      if (sent.status) {
        await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.COMPLETED, response: sent.result });
      } else {
        await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.FAILED, response: sent.result });
      }
    }

    return true;
  } catch (err) {
    console.log(err);
    return false;
  }
};

const checkSingleSmsTasks = async () => {
  try {
    let smsTask = await smsTaskModel.find({ status: CONSTANTS.SMS_STATUSES.PENDING, type: CONSTANTS.SMS_TYPES.SINGLE });
    console.log(`[+] - ${smsTask.length} single sms tasks found`);
    if (smsTask.length > 0) {
      for (let i = 0; i < smsTask.length; i++) {
        let task = smsTask[i];

        // check if toSendData date has passed the current date
        let currentDate = new Date();
        let toSendData = new Date(task.sendAt);
        if (toSendData.getTime() <= currentDate.getTime()) {

          await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.RUNNING });

          let to = task.clients[0];
          let message = task.message;
          let senderId = task.senderId;

          let sent = await sendSMS(to, message, senderId);
          if (sent.status) {
            await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.COMPLETED, response: sent.result });
          } else {
            await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.FAILED, response: sent.result });
          }
        }
      }
    }

    return true;
  } catch (err) {
    console.log(err);
    return false;
  }
};

const checkBatchSmsTasks = async () => {
  try {
    let smsTask = await smsTaskModel.find({ status: CONSTANTS.SMS_STATUSES.PENDING, type: CONSTANTS.SMS_TYPES.BATCH });
    console.log(`[+] - ${smsTask.length} batch email tasks found`);
    if (smsTask.length > 0) {
      for (let i = 0; i < smsTask.length; i++) {
        let task = smsTask[i];

        // check if toSendData date has passed the current date
        let currentDate = new Date();
        let toSendData = new Date(task.sendAt);
        if (toSendData.getTime() <= currentDate.getTime()) {
          await smsTaskModel.updateOne({ _id: task._id }, { result: CONSTANTS.SMS_STATUSES.RUNNING });

          let to = task.clients;
          let message = task.message;
          let senderId = task.senderId;

          let sent = await sendBatchSMS(to, message, senderId);
          if (sent.status) {
            await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.COMPLETED, response: sent.result });
          } else {
            await smsTaskModel.updateOne({ _id: task._id }, { status: CONSTANTS.SMS_STATUSES.FAILED, response: sent.result });
          }
        }
      }
    }

    return true;
  } catch (err) {
    console.log(err);
    return false;
  }
};

// (async () => {
//   let sent = await sendSMS("000000000000", "This is a test message.", "ACME");
//   console.log(sent);
// })();

module.exports = {
  checkSingleSmsTasks,
  checkBatchSmsTasks,
  sendSingleSmsTask,
  sendBatchSmsTask
}