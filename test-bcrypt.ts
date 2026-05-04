import bcrypt from 'bcrypt';

const hash = '$2b$10$N9qo8uLOickgx2ZMRZoMy.Mr/.cZ6lXoYzZbT9Z9K0R6kWsQyJ8Sa';
const password = 'admin123';

bcrypt.compare(password, hash, (err, result) => {
    if (err) console.error(err);
    console.log('Hasil compare:', result); // Harusnya true jika hash cocok
});

// Juga buat hash baru dari 'admin123' untuk melihat perbedaannya
const newHash = await bcrypt.hash('admin123', 10);
console.log('Hash baru untuk admin123:', newHash);