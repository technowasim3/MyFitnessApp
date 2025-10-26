import express from 'express';
import { generateFitnessPlan } from '../controllers/fitnessController.js';
const router = express.Router();

router.post('/plan', generateFitnessPlan);

export default router;
