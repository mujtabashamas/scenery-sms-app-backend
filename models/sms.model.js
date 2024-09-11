const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const smsSchema = new Schema({
  to: {
    type: String,
    required: true,
    trim: true,
  },
  message: {
    type: String,
    required: true,
    trim: true,
  },
  senderId: {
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