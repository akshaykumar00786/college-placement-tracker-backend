import { validationResult } from 'express-validator';
import mongoose from 'mongoose';
import Job from '../models/Job.js';

// List all jobs
export const listJobs = async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
};

// Get a single job
export const getJob = async (req, res) => {
  const { id } = req.params;

  // ✅ Validate MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid Job ID' });
  }

  const job = await Job.findById(id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.json(job);
};

// Post a new job (Admin only)
export const postJob = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { title, description, eligibility, deadline, company, location, salary } = req.body;

  const job = await Job.create({
    title,
    description,
    eligibility,
    deadline,
    company,
    location,
    salary,
    createdBy: req.user.id,
  });

  res.status(201).json(job);
};
 // Delete a job
export const deleteJob = async (req, res) => {
  const { id } = req.params;

  // Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid Job ID' });
  }

  const job = await Job.findById(id);
  if (!job) return res.status(404).json({ message: 'Job not found' });

  await Job.findByIdAndDelete(id);

  res.json({ message: 'Job deleted successfully' });
};

// import { validationResult } from 'express-validator';
// import Job from '../models/Job.js';

// export const listJobs = async (req, res) => {
//   const jobs = await Job.find().sort({ createdAt: -1 });
//   res.json(jobs);
// };

// export const getJob = async (req, res) => {
//   const job = await Job.findById(req.params.id);
//   if (!job) return res.status(404).json({ message: 'Job not found' });
//   res.json(job);
// };

// export const postJob = async (req, res) => {
//   const errors = validationResult(req);
//   if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
//   const { title, description, eligibility, deadline } = req.body;
//   const job = await Job.create({ title, description, eligibility, deadline, createdBy: req.user.id });
//   res.status(201).json(job);
// };
