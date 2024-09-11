var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var smsTaskSchema = new Schema({
  name: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    default: 'pending'
  },
  type: {
    type: String,
    default: 'single'
  },
  clients: {
    type: Array,
    default: []
  },
  message: {
    type: String,
    default: ''
  },
  sendAt: {
    type: Date
  },
  retryCount: {
    type: Number,
    default: 0
  },
  priority: {
    type: String,
    enum: ['low', 'normal', 'high'],
    default: 'normal'
  },
  maxRetries: {
    type: Number,
    default: 3
  },
  response: {
    type: Object,
    default: {}
  },
  senderId: {
    type: String,
    default: ''
  },
  smsId: {
    type: Schema.Types.ObjectId,
    ref: 'Sms'
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

const SmsTask = mongoose.model('SmsTask', smsTaskSchema);

module.exports = SmsTask;
