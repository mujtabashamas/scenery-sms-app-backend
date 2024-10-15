const CONSTANTS = require('../constants');

const userModel = require('../models/user.model');
const smsTaskModel = require('../models/smsTask.model');

const {
  sendSingleSmsTask,
  sendBatchSmsTask
} = require('../services/task.service');

const analytics = async (req, res) => {
  try {
    const totalTasks = await smsTaskModel.countDocuments();
    const pendingTasks = await smsTaskModel.countDocuments({ status: 'pending' });
    const completedTasks = await smsTaskModel.countDocuments({ status: 'completed' });
    const failedTasks = await smsTaskModel.countDocuments({ status: 'failed' });
    const retryCounts = await smsTaskModel.aggregate([
      { $group: { _id: null, totalRetries: { $sum: "$retryCount" } } }
    ]);

    return res.status(200).json({
      message: 'Analytics fetched successfully',
      result: {
        totalTasks,
        pendingTasks,
        completedTasks,
        failedTasks,
        totalRetries: retryCounts.length > 0 ? retryCounts[0].totalRetries : 0
      }
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return res.status(500).json({ error: 'An error occurred while fetching analytics data' });
  }
};

const createSmsCampaign = async (req, res) => {
  try {
    let { name, clients, senderId, sendAt, message, priority } = req.body;
    const user = req.user;

    sendAt = new Date(sendAt).getTime();
    let smsCampaign = new smsTaskModel({
      name,
      status: CONSTANTS.SMS_STATUSES.PENDING,
      type: clients.length > 1 ? CONSTANTS.SMS_TYPES.BATCH : CONSTANTS.SMS_TYPES.SINGLE,
      clients,
      senderId,
      sendAt,
      message,
      priority,
      userId: user._id,
    });
    await smsCampaign.save();

    // check send date
    const now = new Date().getTime();
    if (smsCampaign.sendAt <= now) {
      if (smsCampaign.type === CONSTANTS.SMS_TYPES.SINGLE) {
        await sendSingleSmsTask(smsCampaign);
      } else {
        await sendBatchSmsTask(smsCampaign);
      }
    }

    return res.status(200).json({
      message: 'Sms campaign created successfully',
      result: smsCampaign,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: 'An Error Occured',
      result: false
    });
  }
};

const getAllSmsCampaigns = async (req, res) => {
  try {
    const { search, type, status } = req.query;

    const user = req.user;
    const query = { userId: user._id };
    if (type && type !== "") query.type = type;
    if (status && status !== "") query.status = status;
    if (search && search !== "") {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } },
      ];
    }

    const smsCampaigns = await smsTaskModel.find(query).sort({ createdAt: -1 });

    return res.status(200).json({
      message: 'Sms campaigns fetched successfully',
      result: smsCampaigns,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: 'An Error Occured',
      result: false
    });
  }
}

const getSmsCampaign = async (req, res) => {
  try {
    const { id } = req.params;

    const user = req.user;
    const smsCampaign = await smsTaskModel.findOne({ _id: id, userId: user._id });

    return res.status(200).json({
      message: 'Sms campaign fetched successfully',
      result: smsCampaign,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: 'An Error Occured',
      result: false
    });
  }
}

const updateSmsCampaign = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, clients, sendAt, message, priority,
      senderId } = req.body;

    const user = req.user;
    const smsCampaign = await smsTaskModel.findOne({ _id: id, userId: user._id });

    smsCampaign.name = name;
    smsCampaign.senderId = senderId;
    smsCampaign.clients = clients;
    smsCampaign.sendAt = new Date(sendAt).getTime();
    smsCampaign.message = message;
    smsCampaign.priority = priority;

    await smsCampaign.save();

    return res.status(200).json({
      message: 'Sms campaign updated successfully',
      result: smsCampaign,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: 'An Error Occured',
      result: false
    });
  }
}

const deleteSmsCampaign = async (req, res) => {
  try {
    const { id } = req.params;

    const user = req.user;
    await smsTaskModel.deleteOne({ _id: id, userId: user._id });

    return res.status(200).json({
      message: 'Sms campaign deleted successfully',
      result: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: 'An Error Occured',
      result: false
    });
  }
}

module.exports = {
  analytics,
  createSmsCampaign,
  getAllSmsCampaigns,
  getSmsCampaign,
  updateSmsCampaign,
  deleteSmsCampaign
};