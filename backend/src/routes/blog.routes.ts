import { Router } from 'express';
import { authenticate, isAdmin } from '../middleware/auth.middleware';

const router = Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Blog routes - to be implemented' });
});

export default router;
