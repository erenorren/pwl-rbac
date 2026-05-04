import bcrypt from "bcrypt";

const passwordBaru = "editormagang"; // Ini password asli yang kamu mau
const saltRounds = 10;

const hash = await bcrypt.hash(passwordBaru, saltRounds);
console.log("-----------------------------------------");
console.log("HASIL HASH UNTUK DATABASE:");
console.log(hash);
console.log("-----------------------------------------");