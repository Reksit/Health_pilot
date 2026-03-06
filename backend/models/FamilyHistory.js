const mongoose = require('mongoose');

const familyHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  diabetes: {
    exists: { type: Boolean, default: false },
    relation: [String]
  },
  heartDisease: {
    exists: { type: Boolean, default: false },
    relation: [String]
  },
  hypertension: {
    exists: { type: Boolean, default: false },
    relation: [String]
  },
  cancer: {
    exists: { type: Boolean, default: false },
    relation: [String],
    type: String
  },
  thyroid: {
    exists: { type: Boolean, default: false },
    relation: [String]
  },
  obesity: {
    exists: { type: Boolean, default: false },
    relation: [String]
  },
  mentalHealth: {
    exists: { type: Boolean, default: false },
    relation: [String]
  },
  otherConditions: [{
    name: String,
    relation: [String]
  }],
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('FamilyHistory', familyHistorySchema);
