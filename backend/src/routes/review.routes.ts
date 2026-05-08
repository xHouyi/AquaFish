import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Review routes - to be implemented' });
});

export default router;
