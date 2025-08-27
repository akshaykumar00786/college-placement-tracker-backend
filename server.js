import compression from 'compression';
import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';
import db from './src/config/db.js';
import { errorHandler, notFound } from './src/middleware/error.js';
import appRoutes from './src/routes/applications.routes.js';
import authRoutes from './src/routes/auth.routes.js';
import jobRoutes from './src/routes/jobs.routes.js';
import placedRoutes from './src/routes/placed.routes.js';
import uploadRoutes from './src/routes/upload.routes.js';


const app = express();

// Core middlewares
app.use(helmet());
app.use(compression());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));
app.use(express.json({ limit: '10mb' })); // for safety, though multer handles file streams
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Basic rate limiting (tune later)
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Static for uploaded files (optional for local)
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api', authRoutes);
app.use('/api', jobRoutes);
app.use('/api/applications', appRoutes);
app.use('/api', placedRoutes);
app.use('/api', uploadRoutes);

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
db(process.env.MONGODB_URI)
  .then(() => app.listen(PORT, () => console.log(`🚀 Server running on :${PORT}`)))
  .catch((err) => {
    console.error('DB connect error', err);
    process.exit(1);
  });
