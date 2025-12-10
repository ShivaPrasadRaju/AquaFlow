const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  settings: {
    gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Other' },
    age: { type: Number, default: 25 },
    weight: { type: Number, default: 70 }, // kg
    activityLevel: { type: String, enum: ['Sedentary', 'Moderate', 'Active'], default: 'Moderate' },
    bedtime: { type: String, default: '22:00' }, // HH:mm
    wakeTime: { type: String, default: '07:00' } // HH:mm
  },
  dailyGoal: {
    type: Number,
    default: 2000 // ml
  },
  preferences: {
    notificationsEnabled: { type: Boolean, default: true },
    bottleCapacity: { type: Number, default: 500 }
  },
  streak: {
    current: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
    lastLogDate: { type: Date }
  }
}, { timestamps: true });

// Basic method to calculate goal (simplified version)
UserSchema.methods.calculateGoal = function() {
  let base = 35 * this.settings.weight; // standard 35ml per kg
  if (this.settings.activityLevel === 'Moderate') base += 500;
  if (this.settings.activityLevel === 'Active') base += 1000;
  this.dailyGoal = Math.round(base);
  return this.dailyGoal;
};

module.exports = mongoose.model('User', UserSchema);
