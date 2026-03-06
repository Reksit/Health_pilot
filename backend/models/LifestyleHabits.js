const mongoose = require('mongoose');

const lifestyleHabitsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  sleepDuration: {
    type: Number,
    min: 0,
    max: 24,
    default: 7
  },
  exerciseFrequency: {
    type: String,
    enum: ['never', 'rarely', '1-2 times/week', '3-4 times/week', 'daily'],
    default: 'rarely'
  },
  waterIntake: {
    type: Number,
    min: 0,
    max: 20,
    default: 8
  },
  stressLevel: {
    type: String,
    enum: ['low', 'moderate', 'high', 'very high'],
    default: 'moderate'
  },
  screenTime: {
    type: Number,
    min: 0,
    max: 24,
    default: 4
  },
  smokingHabit: {
    type: String,
    enum: ['never', 'former', 'occasional', 'regular'],
    default: 'never'
  },
  alcoholConsumption: {
    type: String,
    enum: ['never', 'occasional', 'moderate', 'heavy'],
    default: 'never'
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('LifestyleHabits', lifestyleHabitsSchema);
