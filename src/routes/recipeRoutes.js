import express from 'express';
import { findRecipesHandler, getRecipeDetailHandler } from '../controllers/recipeController.js';
const router = express.Router();

router.post('/find', findRecipesHandler);
router.get('/:id', getRecipeDetailHandler);

export default router;
