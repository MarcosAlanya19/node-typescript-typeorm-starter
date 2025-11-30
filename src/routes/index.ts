import { Router } from 'express';
import { AppDataSource } from '../db/data-source';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ ok: true, message: 'API ready' });
});

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    db: AppDataSource.isInitialized ? 'connected' : 'not_initialized',
  });
});

export default router;
