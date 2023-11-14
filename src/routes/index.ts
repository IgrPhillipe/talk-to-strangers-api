import { Router } from 'express';

import AuthRouter from './AuthRoutes';
import UserRouter from './UserRoutes';
import ConversationRouter from './ConversationRoutes';
import GroupRouter from './GroupRoutes';

const router = Router();

router.use(AuthRouter);
router.use(UserRouter);
router.use(ConversationRouter);
router.use(GroupRouter);

router.route('/').get((req, res) => {
  res.send('ok');
});

export default router;
