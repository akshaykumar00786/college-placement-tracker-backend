import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import User from '../models/User.js';

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
}

export const signup = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, password, role, branch, rollNumber, resumeURL, accessCode } = req.body;

  // Access code check
  const must = role === 'admin' ? process.env.ADMIN_CODE : process.env.STUDENT_CODE;
  if (!accessCode || accessCode !== must) return res.status(400).json({ message: 'Invalid access code' });

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email already registered' });

  const user = await User.create({ name, email, password, role, branch, rollNumber, resumeURL });
  const token = signToken(user);
  res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

export const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password, role, accessCode } = req.body;
  const must = role === 'admin' ? process.env.ADMIN_CODE : process.env.STUDENT_CODE;
  if (!accessCode || accessCode !== must) return res.status(400).json({ message: 'Invalid access code' });

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });
  if (role && user.role !== role) return res.status(403).json({ message: 'Role mismatch' });

  const ok = await user.matchPassword(password);
  if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

  const token = signToken(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

export const updateProfile = async (req, res) => {
  const { name, branch, rollNumber, resumeURL } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { $set: { name, branch, rollNumber, resumeURL } },
    { new: true }
  ).select('-password');
  res.json(user);
};
