const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Workout = require('../models/Workout');
const User = require('../models/User');

router.get('/', auth, async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { type, distance, duration, pace, calories, route } = req.body;
    const workout = new Workout({
      userId: req.user.id,
      type,
      distance,
      duration,
      pace,
      calories,
      route
    });
    await workout.save();

    const user = await User.findById(req.user.id);
    user.totalWorkouts += 1;
    user.totalDistance += distance || 0;
    user.totalTime += duration || 0;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastWorkout = user.lastWorkoutDate ? new Date(user.lastWorkoutDate) : null;
    if (lastWorkout) lastWorkout.setHours(0, 0, 0, 0);
    
    if (!lastWorkout || lastWorkout.getTime() !== today.getTime()) {
      user.lastWorkoutDate = today;
      user.workoutDays.push(today);
      
      const dayDiff = lastWorkout ? Math.floor((today - lastWorkout) / (1000 * 60 * 60 * 24)) : 0;
      
      if (dayDiff <= 1) {
        user.streak += 1;
      } else {
        user.streak = 1;
      }
      
      user.points += 50;
      
      if (user.streak === 7) user.points += 200;
      if (user.streak === 30) user.points += 1000;
      
      user.level = Math.floor(user.points / 1000) + 1;
    }
    
    await user.save();
    res.json({ workout, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
