import mongoose from "mongoose";
import Application from '../models/Application.js';

export const applyJob = async (req, res) => {
  const { jobId } = req.params;
  try {
    const exists = await Application.findOne({ studentId: req.user.id, jobId });
    if (exists) {
      return res.status(400).json({ message: 'You have already applied for this job.' });
    }
    const app = await Application.create({ studentId: req.user.id, jobId });
    res.status(201).json(app);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const myApplications = async (req, res) => {
 try {
    const apps = await Application.find({ studentId: req.user.id })
      .populate("jobId"); // taaki job details bhi aaye
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


  //   const list = await Application.find({ studentId: req.user.id }).populate('jobId');
//   res.json(list);
// };

export const listApplicants = async (req, res) => {
  const { jobId } = req.params;

  // Validate ObjectId before query
  if (!mongoose.Types.ObjectId.isValid(jobId)) {
    return res.status(400).json({ message: "Invalid jobId" });
  }

  const apps = await Application.find({ jobId })
    .populate("studentId", "name email branch rollNumber resumeURL")
    .lean();

  const mapped = apps.map(app => ({
    ...app,
    student: app.studentId,
  }));

  res.json(mapped);
};



// export const listApplicants = async (req, res) => {
//   const { jobId } = req.params;
//   const apps = await Application.find({ jobId })
//     .populate('studentId', 'name email branch rollNumber resumeURL')
//     .lean();

//   // 🔹 Remap to "student" key so frontend works as expected
//   const mapped = apps.map(app => ({
//     ...app,
//     student: app.studentId,
//   }));

//   res.json(mapped);
// };

export const shortlist = async (req, res) => {
  const { applicationId } = req.params;
  const app = await Application.findByIdAndUpdate(
    applicationId, 
    { status: 'shortlisted' }, 
    { new: true }
  );
  if (!app) return res.status(404).json({ message: 'Application not found' });
  res.json(app);
};

export const reject = async (req, res) => {
  const { applicationId } = req.params;
  const app = await Application.findByIdAndUpdate(
    applicationId, 
    { status: 'rejected' }, 
    { new: true }
  );
  if (!app) return res.status(404).json({ message: 'Application not found' });
  res.json(app);
};

export const scheduleInterview = async (req, res) => {
  const { applicationId } = req.params;
  const { interviewDate } = req.body; 
  const app = await Application.findByIdAndUpdate(
    applicationId,
    { status: 'interview_scheduled', interviewDate },
    { new: true }
  );
  if (!app) return res.status(404).json({ message: 'Application not found' });
  res.json(app);
};



// import Application from '../models/Application.js';

// export const applyJob = async (req, res) => {
//   const { jobId } = req.params;

//   try {
//     // Check if student already applied
//     const exists = await Application.findOne({ studentId: req.user.id, jobId });
//     if (exists) {
//       return res.status(400).json({ message: 'You have already applied for this job.' });
//     }

//     const app = await Application.create({ studentId: req.user.id, jobId });
//     res.status(201).json(app);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// export const myApplications = async (req, res) => {
//   const list = await Application.find({ studentId: req.user.id }).populate('jobId');
//   res.json(list);
// };

// export const listApplicants = async (req, res) => {
//   const { jobId } = req.params;
//   const apps = await Application.find({ jobId }).populate('studentId', 'name email branch rollNumber resumeURL');
//   res.json(apps);
// };

// export const shortlist = async (req, res) => {
//   const { applicationId } = req.params;
//   const app = await Application.findByIdAndUpdate(applicationId, { status: 'shortlisted' }, { new: true });
//   if (!app) return res.status(404).json({ message: 'Application not found' });
//   res.json(app);
// };

// export const reject = async (req, res) => {
//   const { applicationId } = req.params;
//   const app = await Application.findByIdAndUpdate(applicationId, { status: 'rejected' }, { new: true });
//   if (!app) return res.status(404).json({ message: 'Application not found' });
//   res.json(app);
// };

// export const scheduleInterview = async (req, res) => {
//   const { applicationId } = req.params;
//   const { interviewDate } = req.body; // ISO string
//   const app = await Application.findByIdAndUpdate(
//     applicationId,
//     { status: 'interview_scheduled', interviewDate },
//     { new: true }
//   );
//   if (!app) return res.status(404).json({ message: 'Application not found' });
//   res.json(app);
// };
