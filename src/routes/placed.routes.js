import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { permit, ROLES } from '../middleware/roles.js';
import { listPlaced, addPlaced, deletePlaced, getPlacedStudent } from '../controllers/placed.controller.js';

const r = Router();

// List all placed students
r.get('/placed-students', listPlaced);

// Get single placed student
r.get('/placed-students/:id', auth, getPlacedStudent);

// Admin: Add a placed student
r.post('/placed-students', auth, permit(ROLES.ADMIN), addPlaced);

// Admin: Delete a placed student
r.delete('/placed-students/:id', auth, permit(ROLES.ADMIN), deletePlaced);

export default r;


// import { Router } from 'express';
// import { auth } from '../middleware/auth.js';
// import { permit, ROLES } from '../middleware/roles.js';
// import { listPlaced, addPlaced, deletePlaced } from '../controllers/placed.controller.js';

// const r = Router();

// r.get('/placed-students', listPlaced);

// r.post('/placed-students', auth, permit(ROLES.ADMIN), addPlaced);

// r.delete('/placed-students/:id', auth, permit(ROLES.ADMIN), deletePlaced);

// export default r;
