const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

(async () => {
  try {
    const conn = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "haensup_db",
      multipleStatements: true, // Allow executing multi-statement SQL files
    });
    console.log("✅ Terkoneksi ke database!");

    console.log("🧹 Membersihkan tabel games, produk, dan metode_pembayaran...");
    await conn.query("SET FOREIGN_KEY_CHECKS = 0;");
    await conn.query("TRUNCATE TABLE games;");
    await conn.query("TRUNCATE TABLE produk;");
    await conn.query("TRUNCATE TABLE metode_pembayaran;");
    console.log("✅ Tabel berhasil dikosongkan!");

    console.log("📖 Membaca database/seeder.sql...");
    const seederSqlPath = path.join(__dirname, "database", "seeder.sql");
    const sqlContent = fs.readFileSync(seederSqlPath, "utf8");

    console.log("🚀 Menjalankan data seeder baru...");
    await conn.query(sqlContent);
    console.log("✅ Database berhasil di-seed ulang dengan data bersih (tanpa duplikat)!");

    await conn.query("SET FOREIGN_KEY_CHECKS = 1;");
    await conn.end();
  } catch (err) {
    console.error("❌ Terjadi kesalahan saat membersihkan/seeding database:", err.message);
  }
})();
