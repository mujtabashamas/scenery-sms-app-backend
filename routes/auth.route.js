const CONSTANTS = require('../constants');
const express = require('express');
const router = express.Router();
const authorization = require('../middlewares/authorization');

const {
  register,
  login,
  checkToken,
  updateUserProfile,
  updateUserPassword,
} = require('../controllers/auth.controller');

router.post('/register', register);
router.post('/login', login);

router.get('/check', authorization, checkToken);

router.put('/update-profile', authorization, updateUserProfile);
router.put('/update-password', authorization, updateUserPassword);

module.exports = router;