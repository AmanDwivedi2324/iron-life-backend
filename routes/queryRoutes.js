import express from 'express';
import Query from '../models/Query.js'; // Direct import for simple logic

const router = express.Router();

// User submits a query
router.post('/send', async (req, res) => {
  try {
    const newQuery = new Query(req.body);
    await newQuery.save();
    res.status(201).json({ message: "Query sent to Admin!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin gets all queries
router.get('/all', async (req, res) => {
  try {
    const queries = await Query.find().sort({ createdAt: -1 });
    res.status(200).json(queries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;