import { Request, Response, NextFunction } from 'express';
import { getUserById } from '../models/userModel';

declare module 'express-session' {
    interface SessionData {
        userId?: number;
    }
}

export interface AuthRequest extends Request {
    user?: { id: number; role_id: number };
}

export const setCurrentUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.session.userId) {
        const user = await getUserById(req.session.userId);
        if (user) {
            req.user = { id: user.id, role_id: user.role_id };
        }
    }
    next();
};

export const isAuthenticated = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
        return res.status(401).send('Unauthorized: please login');
    }
    next();
};