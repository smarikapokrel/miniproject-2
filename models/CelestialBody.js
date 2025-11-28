import mongoose from 'mongoose';

const celestialBodySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please give this celestial body a name!'],
    maxlength: 50
  },
  type: {
    type: String,
    required: true,
    enum: ['Star', 'Planet', 'Moon', 'Galaxy', 'Nebula', 'Black Hole']
  },
  size: {
    type: String,
    required: true,
    enum: ['Small', 'Medium', 'Large', 'Giant', 'Supergiant']
  },
  distanceFromEarth: {
    type: String,
    required: true
  },
  discoveredBy: {
    type: String,
    default: 'Unknown'
  },
  isVisibleToNakedEye: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

export default mongoose.model('CelestialBody', celestialBodySchema);