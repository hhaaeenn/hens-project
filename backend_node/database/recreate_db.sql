-- ============================================================
-- HaensUp Database Recreate & Clean Seed Script
-- Database Name: haensup_db
-- 
-- Jalankan query ini di phpMyAdmin atau MySQL CLI untuk
-- membuat ulang database haensup_db secara bersih tanpa duplikat.
-- ============================================================

CREATE DATABASE IF NOT EXISTS haensup_db;
USE haensup_db;

-- Nonaktifkan pengecekan foreign key selama pembersihan
SET FOREIGN_KEY_CHECKS = 0;

-- Drop tabel lama jika ada agar benar-benar bersih
DROP TABLE IF EXISTS transaksi;
DROP TABLE IF EXISTS produk;
DROP TABLE IF EXISTS games;
DROP TABLE IF EXISTS metode_pembayaran;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

-- ── 1. TABEL USERS ──────────────────────────────────────────
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    no_hp VARCHAR(20) DEFAULT NULL,
    role VARCHAR(20) DEFAULT 'user',
    saldo INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── 2. TABEL GAMES ──────────────────────────────────────────
CREATE TABLE games (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_game VARCHAR(100) NOT NULL UNIQUE, -- Menggunakan UNIQUE agar tidak terjadi nama game ganda
    kategori VARCHAR(50) NOT NULL,
    icon_url VARCHAR(255) NOT NULL,
    status VARCHAR(20) DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── 3. TABEL PRODUK ─────────────────────────────────────────
CREATE TABLE produk (
    id INT AUTO_INCREMENT PRIMARY KEY,
    game_id INT NOT NULL,
    nama_produk VARCHAR(100) NOT NULL,
    jumlah_diamond INT NOT NULL,
    harga INT NOT NULL,
    biaya_admin INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE,
    UNIQUE KEY uq_game_produk (game_id, nama_produk) -- Kombinasi game & produk harus unik
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── 4. TABEL METODE PEMBAYARAN ─────────────────────────────
CREATE TABLE metode_pembayaran (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(50) NOT NULL UNIQUE, -- Nama metode pembayaran harus unik
    tipe VARCHAR(30) NOT NULL,
    status VARCHAR(20) DEFAULT 'aktif',
    logo_url VARCHAR(255) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── 5. TABEL TRANSAKSI ──────────────────────────────────────
CREATE TABLE transaksi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL,
    produk_id INT NOT NULL,
    id_game VARCHAR(100) NOT NULL,
    server_game VARCHAR(50) DEFAULT NULL,
    metode_pembayaran VARCHAR(50) NOT NULL,
    total_bayar INT NOT NULL,
    kode_transaksi VARCHAR(50) NOT NULL UNIQUE,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (produk_id) REFERENCES produk(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── 6. SEED DATA GAMES (Menggunakan ID eksplisit) ────────────
INSERT INTO games (id, nama_game, kategori, icon_url, status) VALUES
(1, 'Mobile Legends',      'MOBA',          '/games/mobile_legends.png', 'aktif'),
(2, 'PUBG Mobile',         'Battle Royale', '/games/pubg_mobile.png', 'aktif'),
(3, 'Free Fire',           'Battle Royale', '/games/free_fire.png', 'aktif'),
(4, 'Genshin Impact',      'RPG',           '/games/genshin_impact.png', 'aktif'),
(5, 'Honkai: Star Rail',   'RPG',           '/games/honkai_star_rail.png', 'aktif'),
(6, 'Call of Duty Mobile', 'FPS',           '/games/call_of_duty_mobile.png', 'aktif'),
(7, 'Valorant',            'FPS',           '/games/valorant.png', 'aktif'),
(8, 'Arena of Valor',      'MOBA',          '/games/arena_of_valor.png', 'aktif'),
(9, 'Wild Rift',           'MOBA',          '/games/wild_rift.png', 'aktif'),
(10, 'Clash of Clans',      'Strategy',      '/games/clash_of_clans.png', 'aktif'),
(11, 'Clash Royale',        'Strategy',      '/games/clash_royale.png', 'aktif'),
(12, 'Brawl Stars',         'Action',        '/games/brawl_stars.png', 'aktif'),
(13, 'Pokémon Unite',       'MOBA',          '/games/pokemon_unite.png', 'aktif'),
(14, 'Roblox',             'Sandbox',        '/games/roblox.png', 'aktif'),
(15, 'Ragnarok M',          'MMORPG',        '/games/ragnarok_m.png', 'aktif'),
(16, 'Rise of Kingdoms',    'Strategy',      '/games/rise_of_kingdoms.png', 'aktif'),
(17, 'Tower of Fantasy',    'RPG',           '/games/tower_of_fantasy.png', 'aktif'),
(18, 'Stumble Guys',        'Party',         '/games/stumble_guys.png', 'aktif'),
(19, 'One Piece Bounty',    'Action',        '/games/one_piece_bounty.png', 'aktif'),
(20, 'Fortnite',           'Battle Royale',  '/games/fortnite.png', 'aktif');

-- ── 7. SEED DATA PRODUK (Menggunakan ID eksplisit) ───────────
-- Mobile Legends (game_id = 1)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(1, 1, '3 Diamond',            3,    1000,     0),
(2, 1, '86 Diamond',          86,   19000,  1000),
(3, 1, '172 Diamond',        172,   38000,  1000),
(4, 1, '257 Diamond',        257,   57000,  1000),
(5, 1, '344 Diamond',        344,   75000,  1000),
(6, 1, '514 Diamond',        514,  113000,  1000),
(7, 1, '706 Diamond',        706,  153000,  1500),
(8, 1, '878 Diamond',        878,  190000,  1500),
(9, 1, '1412 Diamond',      1412,  304000,  2000),
(10, 1, '2195 Diamond',      2195,  471000,  2000),
(11, 1, 'Weekly Diamond Pass',  0,   29000,  1000),
(12, 1, 'Twilight Pass',        0,   89000,  2000);

-- PUBG Mobile (game_id = 2)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(13, 2, '4 UC',                 4,    1000,     0),
(14, 2, '60 UC',               60,   16000,  1000),
(15, 2, '325 UC',             325,   76000,  1000),
(16, 2, '660 UC',             660,  149000,  1500),
(17, 2, '1800 UC',           1800,  399000,  2000),
(18, 2, '3850 UC',           3850,  799000,  2500),
(19, 2, '8100 UC',           8100, 1599000,  5000);

-- Free Fire (game_id = 3)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(20, 3, '5 Diamond',            5,    1000,     0),
(21, 3, '70 Diamond',          70,   14000,  1000),
(22, 3, '140 Diamond',        140,   27000,  1000),
(23, 3, '355 Diamond',        355,   68000,  1000),
(24, 3, '720 Diamond',        720,  136000,  1500),
(25, 3, '1450 Diamond',      1450,  270000,  2000),
(26, 3, '2180 Diamond',      2180,  405000,  2000);

-- Genshin Impact (game_id = 4)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(27, 4, '60 Genesis Crystal',  60,   15000,  1000),
(28, 4, '300 Genesis Crystal', 300,   75000,  1000),
(29, 4, '980 Genesis Crystal', 980,  240000,  2000),
(30, 4, '1980 Genesis Crystal',1980,  480000,  2000),
(31, 4, '3280 Genesis Crystal',3280,  780000,  3000),
(32, 4, '6480 Genesis Crystal',6480, 1500000,  5000);

-- Honkai: Star Rail (game_id = 5)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(33, 5, '60 Oneiric Shard',    60,   15000,  1000),
(34, 5, '300 Oneiric Shard',  300,   75000,  1000),
(35, 5, '980 Oneiric Shard',  980,  240000,  2000),
(36, 5, '1980 Oneiric Shard', 1980,  480000,  2000),
(37, 5, '3280 Oneiric Shard', 3280,  780000,  3000);

-- Clash of Clans (game_id = 10)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(38, 10, '80 Gems',            80,   15000,  1000),
(39, 10, '500 Gems',          500,   82000,  1000),
(40, 10, '1200 Gems',        1200,  195000,  1500),
(41, 10, '2500 Gems',        2500,  399000,  2000),
(42, 10, '6500 Gems',        6500,  975000,  3000);

-- Roblox (game_id = 14)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(43, 14, '400 Robux',         400,   75000,  1000),
(44, 14, '800 Robux',         800,  149000,  1500),
(45, 14, '1700 Robux',       1700,  299000,  2000),
(46, 14, '4500 Robux',       4500,  749000,  3000);

-- Fortnite (game_id = 20)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(47, 20, '1000 V-Bucks',     1000,  120000,  1500),
(48, 20, '2800 V-Bucks',     2800,  300000,  2000),
(49, 20, '5000 V-Bucks',     5000,  500000,  2500),
(50, 20, '13500 V-Bucks',   13500, 1200000,  5000);

-- ── 8. SEED DATA METODE PEMBAYARAN (ID eksplisit) ────────────
INSERT INTO metode_pembayaran (id, nama, tipe, status) VALUES
(1, 'DANA',          'ewallet',    'aktif'),
(2, 'OVO',           'ewallet',    'aktif'),
(3, 'GoPay',         'ewallet',    'aktif'),
(4, 'QRIS',          'ewallet',    'aktif'),
(5, 'ShopeePay',     'ewallet',    'aktif'),
(6, 'LinkAja',       'ewallet',    'aktif'),
(7, 'Transfer BCA',  'transfer',   'aktif'),
(8, 'Transfer BNI',  'transfer',   'aktif'),
(9, 'Transfer BRI',  'transfer',   'aktif'),
(10, 'Transfer Mandiri', 'transfer','aktif'),
(11, 'Indomaret',     'minimarket', 'aktif'),
(12, 'Alfamart',      'minimarket', 'aktif');

-- ── 9. SEED DEFAULT ADMIN ACCOUNT ──────────────────────────
-- Password 'admin123' terenkripsi menggunakan bcrypt
INSERT INTO users (id, nama, email, password, no_hp, role, saldo) VALUES
(1, 'Admin HaensUp', 'admin@haensup.com', '$2a$10$tZ3F9bZ7C/21wP3n1Q1YIurFhUv8s3636XnZ.580/37N1oU/UeRvi', '081234567890', 'admin', 1000000000);
