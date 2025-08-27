import { Router } from 'express';
import { body } from 'express-validator';
import { signup, login, updateProfile } from '../controllers/auth.controller.js';
import { auth } from '../middleware/auth.js';

const r = Router();

r.post('/signup',
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').isIn(['student', 'admin']),
  signup
);

r.post('/login',
  body('email').isEmail(),
  body('password').notEmpty(),
  body('role').optional().isIn(['student', 'admin']),
  login
);

r.put('/updateProfile', auth, updateProfile);

export default r;
