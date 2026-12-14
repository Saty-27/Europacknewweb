import express from 'express';
import * as jobController from '../controllers/jobController';
import { protect } from '../middleware/auth';

const router = express.Router();

// Public Routes
router.get('/', jobController.getAllJobs);
router.get('/settings', jobController.getJobSettings);
// Public: the per-role page at /careers/<slug>. Declared before '/:id' so the
// literal path wins over the id parameter.
router.get('/slug/:slug', jobController.getJobBySlug);

// Protected Routes (Admin only)
router.post('/', protect, jobController.createJob);
router.get('/:id', protect, jobController.getJobById);
router.put('/:id', protect, jobController.updateJob);
router.delete('/:id', protect, jobController.deleteJob);
router.put('/settings/update', protect, jobController.updateJobSettings);

export default router;
