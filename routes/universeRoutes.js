import express from 'express';
import CelestialBody from '../models/CelestialBody.js';

const router = express.Router();


router.post('/bodies', async (req, res) => {
  try {
    const newBody = await CelestialBody.create(req.body);
    
    res.status(201).json({
      success: true,
      message: ' New celestial body discovered!',
      data: newBody
    });
    
  } catch (error) {
    res.status(400).json({
      success: false,
      message: ' Failed to add celestial body',
      error: error.message
    });
  }
});


router.get('/bodies', async (req, res) => {
  try {
    const bodies = await CelestialBody.find();
    
    res.status(200).json({
      success: true,
      count: bodies.length,
      data: bodies
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: ' Could not fetch celestial bodies',
      error: error.message
    });
  }
});

export default router;