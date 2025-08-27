import { Router } from 'express';
import { body } from 'express-validator';
import {  getJob, listJobs, postJob , deleteJob } from '../controllers/jobs.controller.js';
import { auth } from '../middleware/auth.js';
import { permit, ROLES } from '../middleware/roles.js';

const r = Router();

r.get('/jobs', listJobs);
r.get('/jobs/:id', getJob); // ✅ Consistent RESTful route

r.post(
  '/jobs',
  auth,
  permit(ROLES.ADMIN),
  body('title').notEmpty(),
  body('description').notEmpty(),
  postJob
);
r.delete('/jobs/:id', auth, permit(ROLES.ADMIN), deleteJob);

export default r;
// import { Router } from 'express';
// import { body } from 'express-validator';
// import { getJob, listJobs, postJob } from '../controllers/jobs.controller.js';
// import { auth } from '../middleware/auth.js';
// import { permit, ROLES } from '../middleware/roles.js';

// const r = Router();

// r.get('/jobs', listJobs);
// r.get('/job/:id', getJob);

// r.post('/jobs', auth, permit(ROLES.ADMIN),
//   body('title').notEmpty(),
//   body('description').notEmpty(),
//   postJob
// );


// export default r;
