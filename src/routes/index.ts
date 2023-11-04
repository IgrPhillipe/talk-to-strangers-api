import { Router } from 'express';
import AuthRouter from './AuthRoutes';

const router = Router();

router.use('/auth', AuthRouter);

router.route('/').get((req, res) => {
  res.send('ok');
});

export default router;
