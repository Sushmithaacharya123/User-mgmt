// src/routes/analytics.ts
import express from 'express';
import User from '../models/User';

const router = express.Router();

router.get('/stats', async (_req, res) => {
  try {
    const [avg] = await User.aggregate([
      { $group: { _id: null, avgAge: { $avg: '$age' } } }
    ]);

    const [count] = await User.aggregate([{ $count: 'totalUsers' }]);

    res.json({
      avgAge: avg?.avgAge ?? 0,
      totalUsers: count?.totalUsers ?? 0
    });
  } catch (err) {
    res.status(500).json({ message: 'Aggregation error', error: err });
  }
});

export default router;
