import { Router } from 'express';
import { authenticate, isAdmin } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticate, (req, res) => {
  res.json({ success: true, message: 'Order routes - to be implemented' });
});

export default router;
