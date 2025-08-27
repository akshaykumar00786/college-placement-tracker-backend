import { Router } from 'express';
import { uploadFile, uploadMiddleware } from '../controllers/upload.controller.js';
import { auth } from '../middleware/auth.js';

const router = Router();

// Protected upload endpoint
router.post('/upload', auth, uploadMiddleware, uploadFile);

export default router;


// import { Router } from 'express';
// import { uploadFile, uploadMiddleware } from '../controllers/upload.controller.js';
// import { auth } from '../middleware/auth.js';

// const r = Router();

// // open endpoint (or protect with auth if you want)
// r.post('/upload', auth, uploadMiddleware, uploadFile);

// export default r;
