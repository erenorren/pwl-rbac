import bcrypt from 'bcrypt';
import mysql from 'mysql2/promise';

const hash = await bcrypt.hash('admin123', 10);
console.log('Hash baru:', hash);

// Optional: langsung update ke database jika ingin
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Sh3Belajar!SQL', // isi password MySQL Anda
    database: 'rbac_db'
});

await pool.query('UPDATE users SET password = ? WHERE username = ?', [hash, 'admin']);
console.log('Password admin direset');
process.exit();