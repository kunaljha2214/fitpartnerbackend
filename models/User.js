const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String, default: '' },
  level: { type: Number, default: 1 },
  streak: { type: Number, default: 0 },
  totalWorkouts: { type: Number, default: 0 },
  totalDistance: { type: Number, default: 0 },
  totalTime: { type: Number, default: 0 },
  points: { type: Number, default: 0 },
  lastWorkoutDate: { type: Date },
  workoutDays: [{ type: Date }],
  badges: [{ type: String }],
  preferences: {
    exerciseTypes: [{ type: String }],
    maxDistance: { type: Number, default: 10 },
    shareLocation: { type: Boolean, default: true }
  },
  location: {
    lat: { type: Number },
    lng: { type: Number },
    lastUpdated: { type: Date }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
