const CONSTANTS = require('../constants');
const express = require('express');
const router = express.Router();
const authorization = require('../middlewares/authorization');

const {
  analytics,
  createSmsCampaign,
  getAllSmsCampaigns,
  getSmsCampaign,
  updateSmsCampaign,
  deleteSmsCampaign
} = require('../controllers/sms.controller');

router.get('/analytics', authorization, analytics);
router.post('/', authorization, createSmsCampaign);
router.get('/all', authorization, getAllSmsCampaigns);
router.get('/:id', authorization, getSmsCampaign);
router.put('/:id', authorization, updateSmsCampaign);
router.delete('/:id', authorization, deleteSmsCampaign);

module.exports = router;