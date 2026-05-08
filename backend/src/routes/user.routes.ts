import { Router } from 'express';
import { authenticate, isAdmin } from '../middleware/auth.middleware';

const router = Router();

// Placeholder - will be implemented
router.get('/profile', authenticate, (req, res) => {
  res.json({ success: true, message: 'User routes - to be implemented' });
});

export default router;
