import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import fitnessRoutes from './routes/fitnessRoutes.js';
import dietRoutes from './routes/dietRoutes.js';
import recipeRoutes from './routes/recipeRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => res.send('AI Fitness Backend (Node) Running ✅'));

app.use('/user', userRoutes);
app.use('/fitness', fitnessRoutes);
app.use('/diet', dietRoutes);
app.use('/recipes', recipeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
