-- ============================================================
-- HaensUp Database Seeder (Clean Version with Explicit IDs)
-- Jalankan di phpMyAdmin atau MySQL CLI setelah CREATE TABLE
-- ============================================================

USE haensup_db;

-- ── GAMES (20 game populer dengan ID eksplisit) ──────────────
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
(20, 'Fortnite',           'Battle Royale',  '/games/fortnite.png', 'aktif')
ON DUPLICATE KEY UPDATE nama_game=VALUES(nama_game), kategori=VALUES(kategori), icon_url=VALUES(icon_url), status=VALUES(status);

-- ── PRODUK (Dengan ID eksplisit) ───────────────────────────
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
(12, 1, 'Twilight Pass',        0,   89000,  2000)
ON DUPLICATE KEY UPDATE game_id=VALUES(game_id), nama_produk=VALUES(nama_produk), jumlah_diamond=VALUES(jumlah_diamond), harga=VALUES(harga), biaya_admin=VALUES(biaya_admin);

-- PUBG Mobile (game_id = 2)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(13, 2, '4 UC',                 4,    1000,     0),
(14, 2, '60 UC',               60,   16000,  1000),
(15, 2, '325 UC',             325,   76000,  1000),
(16, 2, '660 UC',             660,  149000,  1500),
(17, 2, '1800 UC',           1800,  399000,  2000),
(18, 2, '3850 UC',           3850,  799000,  2500),
(19, 2, '8100 UC',           8100, 1599000,  5000)
ON DUPLICATE KEY UPDATE game_id=VALUES(game_id), nama_produk=VALUES(nama_produk), jumlah_diamond=VALUES(jumlah_diamond), harga=VALUES(harga), biaya_admin=VALUES(biaya_admin);

-- Free Fire (game_id = 3)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(20, 3, '5 Diamond',            5,    1000,     0),
(21, 3, '70 Diamond',          70,   14000,  1000),
(22, 3, '140 Diamond',        140,   27000,  1000),
(23, 3, '355 Diamond',        355,   68000,  1000),
(24, 3, '720 Diamond',        720,  136000,  1500),
(25, 3, '1450 Diamond',      1450,  270000,  2000),
(26, 3, '2180 Diamond',      2180,  405000,  2000)
ON DUPLICATE KEY UPDATE game_id=VALUES(game_id), nama_produk=VALUES(nama_produk), jumlah_diamond=VALUES(jumlah_diamond), harga=VALUES(harga), biaya_admin=VALUES(biaya_admin);

-- Genshin Impact (game_id = 4)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(27, 4, '60 Genesis Crystal',  60,   15000,  1000),
(28, 4, '300 Genesis Crystal', 300,   75000,  1000),
(29, 4, '980 Genesis Crystal', 980,  240000,  2000),
(30, 4, '1980 Genesis Crystal',1980,  480000,  2000),
(31, 4, '3280 Genesis Crystal',3280,  780000,  3000),
(32, 4, '6480 Genesis Crystal',6480, 1500000,  5000)
ON DUPLICATE KEY UPDATE game_id=VALUES(game_id), nama_produk=VALUES(nama_produk), jumlah_diamond=VALUES(jumlah_diamond), harga=VALUES(harga), biaya_admin=VALUES(biaya_admin);

-- Honkai: Star Rail (game_id = 5)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(33, 5, '60 Oneiric Shard',    60,   15000,  1000),
(34, 5, '300 Oneiric Shard',  300,   75000,  1000),
(35, 5, '980 Oneiric Shard',  980,  240000,  2000),
(36, 5, '1980 Oneiric Shard', 1980,  480000,  2000),
(37, 5, '3280 Oneiric Shard', 3280,  780000,  3000)
ON DUPLICATE KEY UPDATE game_id=VALUES(game_id), nama_produk=VALUES(nama_produk), jumlah_diamond=VALUES(jumlah_diamond), harga=VALUES(harga), biaya_admin=VALUES(biaya_admin);

-- Clash of Clans (game_id = 10)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(38, 10, '80 Gems',            80,   15000,  1000),
(39, 10, '500 Gems',          500,   82000,  1000),
(40, 10, '1200 Gems',        1200,  195000,  1500),
(41, 10, '2500 Gems',        2500,  399000,  2000),
(42, 10, '6500 Gems',        6500,  975000,  3000)
ON DUPLICATE KEY UPDATE game_id=VALUES(game_id), nama_produk=VALUES(nama_produk), jumlah_diamond=VALUES(jumlah_diamond), harga=VALUES(harga), biaya_admin=VALUES(biaya_admin);

-- Roblox (game_id = 14)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(43, 14, '400 Robux',         400,   75000,  1000),
(44, 14, '800 Robux',         800,  149000,  1500),
(45, 14, '1700 Robux',       1700,  299000,  2000),
(46, 14, '4500 Robux',       4500,  749000,  3000)
ON DUPLICATE KEY UPDATE game_id=VALUES(game_id), nama_produk=VALUES(nama_produk), jumlah_diamond=VALUES(jumlah_diamond), harga=VALUES(harga), biaya_admin=VALUES(biaya_admin);

-- Fortnite (game_id = 20)
INSERT INTO produk (id, game_id, nama_produk, jumlah_diamond, harga, biaya_admin) VALUES
(47, 20, '1000 V-Bucks',     1000,  120000,  1500),
(48, 20, '2800 V-Bucks',     2800,  300000,  2000),
(49, 20, '5000 V-Bucks',     5000,  500000,  2500),
(50, 20, '13500 V-Bucks',   13500, 1200000,  5000)
ON DUPLICATE KEY UPDATE game_id=VALUES(game_id), nama_produk=VALUES(nama_produk), jumlah_diamond=VALUES(jumlah_diamond), harga=VALUES(harga), biaya_admin=VALUES(biaya_admin);

-- ── METODE PEMBAYARAN (Dengan ID eksplisit) ──────────────────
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
(12, 'Alfamart',      'minimarket', 'aktif')
ON DUPLICATE KEY UPDATE nama=VALUES(nama), tipe=VALUES(tipe), status=VALUES(status);
