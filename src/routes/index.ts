import { Router } from 'express';

import AuthRouter from './AuthRoutes';
import UserRouter from './UserRoutes';

const router = Router();

router.use(AuthRouter);
router.use(UserRouter);

router.route('/').get((req, res) => {
  res.send('ok');
});

export default router;
