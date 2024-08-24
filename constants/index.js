require("dotenv").config();

const MONGODB_URI = process.env.MONGODB_URI;

const APP_NAME = process.env.APP_NAME;
const APP_URL = process.env.APP_URL;
const APP_LOGO = process.env.APP_LOGO;
const APP_BACKEND_URL = process.env.APP_BACKEND_URL;

const TOKEN_SECRET = process.env.TOKEN_SECRET;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;
const TOKEN_EXPIRY = process.env.TOKEN_EXPIRY;
const REFRESH_TOKEN_EXPIRY = process.env.REFRESH_TOKEN_EXPIRY;

const SMSGLOBAL_API_KEY = process.env.SMSGLOBAL_API_KEY;
const SMSGLOBAL_API_SECRET = process.env.SMSGLOBAL_API_SECRET;
const SMSGLOBAL_NUMBER = process.env.SMSGLOBAL_NUMBER;

const SMS_STATUSES = {
  PENDING: 'pending',
  SENT: 'sent',
  FAILED: 'failed',
};

const SMS_TYPES = {
  SINGLE: 'single',
  CAMPAIGN: 'campaign',
};

module.exports = {
  MONGODB_URI,
  APP_NAME,
  APP_URL,
  APP_LOGO,
  APP_BACKEND_URL,
  TOKEN_SECRET,
  REFRESH_TOKEN_SECRET,
  TOKEN_EXPIRY,
  REFRESH_TOKEN_EXPIRY,
  SMSGLOBAL_API_KEY,
  SMSGLOBAL_API_SECRET,
  SMSGLOBAL_NUMBER,
  SMS_STATUSES,
  SMS_TYPES
};