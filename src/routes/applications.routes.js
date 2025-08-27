import { Router } from 'express';
import {
  applyJob,
  listApplicants,
  myApplications,
  reject,
  scheduleInterview,
  shortlist
} from '../controllers/applications.controller.js';
import { auth } from '../middleware/auth.js';
import { permit, ROLES } from '../middleware/roles.js';

const r =  Router();

// Student
// r.post('/applications/apply/:jobId', auth, permit(ROLES.STUDENT), applyJob);    // POST /api/apply/:jobId
// r.get('/applications', auth, permit(ROLES.STUDENT), myApplications); // GET /api/applications
// r.get("/", authMiddleware, MyApplications);
// Student
r.post('/apply/:jobId', auth, permit(ROLES.STUDENT), applyJob);    // POST /api/apply/:jobId
r.get('/', auth, permit(ROLES.STUDENT), myApplications); // GET /api/applications
// Admin
r.get('/job/:jobId', auth, permit(ROLES.ADMIN), listApplicants);
r.post('/shortlist/:applicationId', auth, permit(ROLES.ADMIN), shortlist);
r.post('/reject/:applicationId', auth, permit(ROLES.ADMIN), reject);
r.post('/schedule/:applicationId', auth, permit(ROLES.ADMIN), scheduleInterview);

export default r;


// import { Router } from 'express';
// import { auth } from '../middleware/auth.js';
// import { permit, ROLES } from '../middleware/roles.js';
// import { 
//   applyJob, 
//   myApplications, 
//   listApplicants, 
//   shortlist, 
//   reject, 
//   scheduleInterview 
// } from '../controllers/applications.controller.js';

// const r = Router();

// // Student actions
// r.post('/apply/:jobId', auth, permit(ROLES.STUDENT), applyJob);
// r.get('/applications', auth, permit(ROLES.STUDENT), myApplications);

// // Admin views per job (🔹 changed to /job/:jobId)
// r.get('/applications/job/:jobId', auth, permit(ROLES.ADMIN), listApplicants);

// // Admin decisions
// r.post('/shortlist/:applicationId', auth, permit(ROLES.ADMIN), shortlist);
// r.post('/reject/:applicationId', auth, permit(ROLES.ADMIN), reject);
// r.post('/schedule/:applicationId', auth, permit(ROLES.ADMIN), scheduleInterview);

// export default r;


// import { Router } from 'express';
// import { auth } from '../middleware/auth.js';
// import { permit, ROLES } from '../middleware/roles.js';
// import { applyJob, myApplications, listApplicants, shortlist, reject, scheduleInterview } from '../controllers/applications.controller.js';

// const r = Router();

// // Student actions
// r.post('/apply/:jobId', auth, permit(ROLES.STUDENT), applyJob);
// r.get('/applications', auth, permit(ROLES.STUDENT), myApplications);

// // Admin views per job
// r.get('/applicants/:jobId', auth, permit(ROLES.ADMIN), listApplicants);

// // Admin decisions
// r.post('/shortlist/:applicationId', auth, permit(ROLES.ADMIN), shortlist);
// r.post('/reject/:applicationId', auth, permit(ROLES.ADMIN), reject);

// // Interview schedule
// r.post('/schedule/:applicationId', auth, permit(ROLES.ADMIN), scheduleInterview);

// export default r;
