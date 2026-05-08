import { Router } from 'express';
import { authenticate, isAdmin } from '../middleware/auth.middleware';

const router = Router();

router.get('/dashboard', authenticate, isAdmin, (req, res) => {
  res.json({ success: true, message: 'Analytics routes - to be implemented' });
});

export default router;
