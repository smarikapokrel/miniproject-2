import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import universeRoutes from './routes/universeRoutes.js';


dotenv.config();

console.log('🔍 DEBUG: MONGO_URI exists?', !!process.env.MONGO_URI);
console.log('🔍 DEBUG: PORT exists?', !!process.env.PORT);


connectDB();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());


app.use('/api/universe', universeRoutes);


app.get('/', (req, res) => {
  res.json({
    message: ' Welcome to Universe Explorer API!',
    endpoints: {
      'Add celestial body': 'POST /api/universe/bodies',
      'Get all bodies': 'GET /api/universe/bodies'
    }
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(` Universe Explorer server launched on port ${PORT}`);
  console.log(` Explore at: http://localhost:${PORT}`);
});