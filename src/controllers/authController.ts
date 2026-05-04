import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { getUserByUsername } from '../models/userModel';

export const loginPage = (req: Request, res: Response) => {
    res.render('layouts/main', {
        title: 'Login',
        body: 'login',
        error: null
    });
};

export const login = async (req: Request, res: Response) => {
    const { username, password } = req.body;
    console.log('Username input:', username);
    console.log('Password input:', password);

    const user = await getUserByUsername(username);
    console.log('User dari DB:', user);

    if (!user) {
        console.log('User tidak ditemukan');
        return res.render('layouts/main', {
            title: 'Login',
            body: 'login',
            error: 'Username atau password salah'
        });
    }

    const match = await bcrypt.compare(password, user.password);
    console.log('Hasil bcrypt.compare:', match);

    if (!match) {
        console.log('Password tidak cocok');
        return res.render('layouts/main', {
            title: 'Login',
            body: 'login',
            error: 'Username atau password salah'
        });
    }

    req.session.userId = user.id;
    console.log('Login sukses, redirect ke /users');
    res.redirect('/users');
};

export const logout = (req: Request, res: Response) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
};