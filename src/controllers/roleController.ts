import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { getAllRoles, createRole, deleteRole } from '../models/roleModel';
import { getAllPermissions, assignPermissionToRole } from '../models/permissionModel';

export const listRoles = async (req: AuthRequest, res: Response) => {
    const roles = await getAllRoles();
    const permissions = await getAllPermissions();
    res.render('layouts/main', {
        title: 'Role Management',
        body: './roles/list',
        roles,
        permissions
    });
};

export const storeRole = async (req: AuthRequest, res: Response) => {
    await createRole(req.body.name);
    res.redirect('/roles');
};

export const assignPermission = async (req: AuthRequest, res: Response) => {
    const { roleId, permissionId } = req.body;
    await assignPermissionToRole(parseInt(roleId), parseInt(permissionId));
    res.redirect('/roles');
};

export const removeRole = async (req: AuthRequest, res: Response) => {
    await deleteRole(parseInt(req.params.id));
    res.redirect('/roles');
};