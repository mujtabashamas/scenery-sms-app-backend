var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var smsTaskSchema = new Schema({
  status: {
    type: String,
    default: 'active'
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
  clientName: {
    type: String,
    default: ''
  },
  strategyName: {
    type: String,
    default: ''
  },
  sendAt: {
    type: Date
  },
  smsId: {
    type: Schema.Types.ObjectId,
    ref: 'Sms'
  }
}, {
  timestamps: true
});

const SmsTask = mongoose.model('SmsTask', smsTaskSchema);

module.exports = SmsTask;
