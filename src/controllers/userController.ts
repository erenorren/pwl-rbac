import { Response } from 'express';
import { AuthRequest } from '../middleware/authMiddleware';
import { getAllUsers, createUser, deleteUser } from '../models/userModel';
import bcrypt from 'bcrypt';

export const listUsers = async (req: AuthRequest, res: Response) => {
    const users = await getAllUsers();
    res.render('layouts/main', {
        title: 'User Management',
        body: './users/list',
        users,
        userRole: req.user?.role_id
    });
};

export const createUserPage = async (req: AuthRequest, res: Response) => {
    const { getAllRoles } = await import('../models/roleModel');
    const roles = await getAllRoles();
    res.render('layouts/main', {
        title: 'Tambah User',
        body: './users/create',
        roles
    });
};

export const storeUser = async (req: AuthRequest, res: Response) => {
    const { username, password, role_id } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await createUser(username, hashed, parseInt(role_id));
    res.redirect('/users');
};

export const removeUser = async (req: AuthRequest, res: Response) => {
    await deleteUser(parseInt(req.params.id));
    res.redirect('/users');
};