const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  distance: { type: Number, default: 0 },
  duration: { type: Number, required: true },
  pace: { type: Number, default: 0 },
  calories: { type: Number, default: 0 },
  route: [{
    lat: Number,
    lng: Number,
    timestamp: Date
  }],
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Workout', workoutSchema);
