import { Router } from 'express';
import { listUsers, createUserPage, storeUser, removeUser } from '../controllers/userController';
import { checkPermission } from '../middleware/rbacMiddleware';
import { isAuthenticated } from '../middleware/authMiddleware';

const router = Router();
router.use(isAuthenticated);
router.get('/', checkPermission('user:view'), listUsers);
router.get('/create', checkPermission('user:create'), createUserPage);
router.post('/', checkPermission('user:create'), storeUser);
router.delete('/:id', checkPermission('user:delete'), removeUser);
export default router;