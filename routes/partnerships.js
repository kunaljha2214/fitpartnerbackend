const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Partnership = require('../models/Partnership');

router.post('/', auth, async (req, res) => {
  try {
    const { receiverId } = req.body;
    const existing = await Partnership.findOne({
      $or: [
        { requester: req.user.id, receiver: receiverId },
        { requester: receiverId, receiver: req.user.id }
      ]
    });
    
    if (existing) return res.status(400).json({ msg: 'Partnership request already exists' });
    
    const partnership = new Partnership({
      requester: req.user.id,
      receiver: receiverId
    });
    await partnership.save();
    res.json(partnership);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const { status } = req.query;
    const query = {
      $or: [{ requester: req.user.id }, { receiver: req.user.id }]
    };
    if (status) query.status = status;
    
    const partnerships = await Partnership.find(query)
      .populate('requester', 'name avatar level streak')
      .populate('receiver', 'name avatar level streak');
    res.json(partnerships);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const partnership = await Partnership.findById(req.params.id);
    if (!partnership) return res.status(404).json({ msg: 'Partnership not found' });
    if (partnership.receiver.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    
    partnership.status = status;
    await partnership.save();
    res.json(partnership);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
