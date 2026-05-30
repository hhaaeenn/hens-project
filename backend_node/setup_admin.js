require("dotenv").config();
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

(async () => {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "haensup_db",
  });

  try {
    console.log("🔄 Menghubungkan ke database...");
    
    // 1. Cek apakah kolom 'role' sudah ada di tabel 'users'
    const [columns] = await pool.query("DESCRIBE users;");
    const roleColExists = columns.some((col) => col.Field === "role");

    if (!roleColExists) {
      console.log("⚙️ Kolom 'role' tidak ditemukan. Menambahkan kolom 'role' ke tabel 'users'...");
      await pool.query("ALTER TABLE users ADD COLUMN role VARCHAR(20) DEFAULT 'user' AFTER no_hp;");
      console.log("✅ Kolom 'role' berhasil ditambahkan!");
    } else {
      console.log("ℹ️ Kolom 'role' sudah ada di tabel 'users'.");
    }

    // 2. Cek apakah akun admin@haensup.com sudah ada
    const [existing] = await pool.query("SELECT id FROM users WHERE email = ?;", ["admin@haensup.com"]);

    if (existing.length === 0) {
      console.log("🚀 Akun admin@haensup.com belum terdaftar. Membuat akun admin baru...");
      
      const adminPassword = "admin123";
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      
      await pool.query(
        `INSERT INTO users (nama, email, password, no_hp, role, saldo) 
         VALUES (?, ?, ?, ?, ?, ?);`,
        [
          "Admin HaensUp",
          "admin@haensup.com",
          hashedPassword,
          "081234567890",
          "admin",
          1000000000 // 1 Milyar Rupiah
        ]
      );
      
      console.log("\n=========================================");
      console.log("🎉 AKUN ADMIN BERHASIL DIBUAT!");
      console.log("📧 Email    : admin@haensup.com");
      console.log("🔑 Password : admin123");
      console.log("🛡️  Role     : admin");
      console.log("💰 Saldo    : Rp 1.000.000.000 (1 Milyar)");
      console.log("=========================================\n");
    } else {
      console.log("ℹ️ Akun admin@haensup.com sudah ada di database.");
      
      // Update role dan saldo jika belum diset admin
      await pool.query(
        "UPDATE users SET role = 'admin', saldo = 1000000000 WHERE email = ?;",
        ["admin@haensup.com"]
      );
      console.log("✅ Data akun admin@haensup.com yang sudah ada berhasil diperbarui!");
    }

  } catch (err) {
    console.error("❌ Terjadi kesalahan saat menyiapkan akun admin:", err.message);
  } finally {
    await pool.end();
    console.log("🔌 Koneksi database ditutup.");
  }
})();
