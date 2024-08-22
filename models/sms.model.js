const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const smsSchema = new Schema({
  subject: {
    type: String,
    required: true,
    trim: true,
  },
  body: {
    type: String,
    required: true,
    trim: true,
  },
  sendAt: {
    type: Date,
    default: Date.now,
  }
}, {
  timestamps: true,
});

const Sms = mongoose.model('Sms', smsSchema);

module.exports = Sms;