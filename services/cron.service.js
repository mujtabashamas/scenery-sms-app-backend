const CONSTANTS = require('../constants');
const cron = require('node-cron');

const {
  checkSingleSmsTasks,
  checkBatchSmsTasks,
} = require('./task.service');

let singleSmsTaskRunning = false;
let batchSmsTaskRunning = false;

async function scheduleSingleSmsTask() {
  // console.log("runnnnn on")
  if (!singleSmsTaskRunning) {
    singleSmsTaskRunning = true;
    await checkSingleSmsTasks();
    // console.log("runnnnn off")
    singleSmsTaskRunning = false;
  }
}

async function scheduleBatchSmsTask() {
  if (!batchSmsTaskRunning) {
    batchSmsTaskRunning = true;
    await checkBatchSmsTasks();
    batchSmsTaskRunning = false;
  }
}

// Schedule a job to run every 1 min
cron.schedule('*/1 * * * *', scheduleSingleSmsTask);
cron.schedule('*/1 * * * *', scheduleBatchSmsTask);
scheduleSingleSmsTask();
scheduleBatchSmsTask();