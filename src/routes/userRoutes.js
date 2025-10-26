import express from 'express';
import { createOrUpdateUser, getUser } from '../controllers/userController.js';
const router = express.Router();

router.post('/create', createOrUpdateUser);
router.get('/:email', getUser);

export default router;
