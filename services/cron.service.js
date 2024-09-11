const CONSTANTS = require('../constants');
const smsModel = require('../models/sms.model');
const smsTaskModel = require('../models/smsTask.model');

require('../services/smsglobal.service');

// const checkSingleSmsTasks = async () => {
//   try {
//     let smsTask = await smsTaskModel.find({ tatus: "pending", type: "single" });
//     console.log(`[+] - ${smsTask.length} single sms tasks found`);
//     if (smsTask.length > 0) {
//       for (let i = 0; i < smsTask.length; i++) {
//         let task = smsTask[i];

//         // check if toSendData date has passed the current date
//         let currentDate = new Date();
//         let toSendData = new Date(task.sendAt);
//         if (toSendData.getTime() <= currentDate.getTime()) {

//           await smsTaskModel.updateOne({ _id: task._id }, { status: "running" });

//           let to = task.clientNumber;
//           let message = task.message;

//           let sent = await sendSms(to, message);
//           if (sent.status) {
//             await smsTaskModel.updateOne({ _id: task._id }, { status: "completed", response: sent.result });
//           } else {
//             await smsTaskModel.updateOne({ _id: task._id }, { status: "failed", response: sent.result });
//           }
//         }
//       }
//     }

//     return true;
//   } catch (err) {
//     console.log(err);
//     return false;
//   }
// };

// const checkBatchSmsTasks = async () => {
//   try {
//     let smsTask = await smsTaskModel.find({ status: "pending", type: "batch" });
//     console.log(`[+] - ${smsTask.length} batch email tasks found`);
//     if (smsTask.length > 0) {
//       for (let i = 0; i < smsTask.length; i++) {
//         let task = smsTask[i];

//         // check if toSendData date has passed the current date
//         let currentDate = new Date();
//         let toSendData = new Date(task.sendAt);
//         if (toSendData.getTime() <= currentDate.getTime()) {
//           await smsTaskModel.updateOne({ _id: task._id }, { result: "running" });
//           let response = [];
//           for (let j = 0; j < task.clients.length; j++) {
//             let client = task.clients[j];
//             let to = client;
//             let message = task.message;
//             let sent = await sendSms(to, message);
//             response.push({
//               to: to,
//               status: sent.status,
//               result: sent.result
//             });
//           }
//           await smsTaskModel.updateOne({ _id: task._id }, { result: "completed", response: response });
//         }
//       }
//     }

//     return true;
//   } catch (err) {
//     console.log(err);
//     return false;
//   }
// };

// module.exports = {
//   checkSingleSmsTasks,
//   checkBatchSmsTasks,
// }