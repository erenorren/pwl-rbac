import { Router } from 'express';
import { listRoles, storeRole, assignPermission, removeRole } from '../controllers/roleController';
import { checkPermission } from '../middleware/rbacMiddleware';
import { isAuthenticated } from '../middleware/authMiddleware';

const router = Router();
router.use(isAuthenticated);
router.get('/', checkPermission('role:view'), listRoles);
router.post('/', checkPermission('role:create'), storeRole);
router.post('/assign-permission', checkPermission('permission:assign'), assignPermission);
router.delete('/:id', checkPermission('role:create'), removeRole);
export default router;