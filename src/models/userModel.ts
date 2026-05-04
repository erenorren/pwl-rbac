import pool from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface User extends RowDataPacket {
    id: number;
    username: string;
    password: string;
    role_id: number;
}

export const getAllUsers = async (): Promise<User[]> => {
    const [rows] = await pool.query<User[]>('SELECT id, username, role_id FROM users');
    return rows;
};

export const getUserById = async (id: number): Promise<User | null> => {
    const [rows] = await pool.query<User[]>('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0] || null;
};

export const getUserByUsername = async (username: string): Promise<User | null> => {
    const [rows] = await pool.query<User[]>('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0] || null;
};

export const createUser = async (username: string, password: string, role_id: number) => {
    const [result] = await pool.query<ResultSetHeader>(
        'INSERT INTO users (username, password, role_id) VALUES (?, ?, ?)',
        [username, password, role_id]
    );
    return result;
};

export const deleteUser = async (id: number) => {
    const [result] = await pool.query<ResultSetHeader>('DELETE FROM users WHERE id = ?', [id]);
    return result;
};