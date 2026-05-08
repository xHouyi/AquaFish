import { Router } from 'express';

const router = Router();

router.post('/create', (req, res) => {
  res.json({ success: true, message: 'Payment routes - to be implemented' });
});

export default router;
