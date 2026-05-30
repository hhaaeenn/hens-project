<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // ── 1. SEED DATA GAMES ──────────────────────────────────────
        $games = [
            ['id' => 1, 'nama_game' => 'Mobile Legends',      'kategori' => 'MOBA',          'icon_url' => '/games/mobile_legends.png', 'status' => 'aktif'],
            ['id' => 2, 'nama_game' => 'PUBG Mobile',         'kategori' => 'Battle Royale', 'icon_url' => '/games/pubg_mobile.png', 'status' => 'aktif'],
            ['id' => 3, 'nama_game' => 'Free Fire',           'kategori' => 'Battle Royale', 'icon_url' => '/games/free_fire.png', 'status' => 'aktif'],
            ['id' => 4, 'nama_game' => 'Genshin Impact',      'kategori' => 'RPG',           'icon_url' => '/games/genshin_impact.png', 'status' => 'aktif'],
            ['id' => 5, 'nama_game' => 'Honkai: Star Rail',   'kategori' => 'RPG',           'icon_url' => '/games/honkai_star_rail.png', 'status' => 'aktif'],
            ['id' => 6, 'nama_game' => 'Call of Duty Mobile', 'kategori' => 'FPS',           'icon_url' => '/games/call_of_duty_mobile.png', 'status' => 'aktif'],
            ['id' => 7, 'nama_game' => 'Valorant',            'kategori' => 'FPS',           'icon_url' => '/games/valorant.png', 'status' => 'aktif'],
            ['id' => 8, 'nama_game' => 'Arena of Valor',      'kategori' => 'MOBA',          'icon_url' => '/games/arena_of_valor.png', 'status' => 'aktif'],
            ['id' => 9, 'nama_game' => 'Wild Rift',           'kategori' => 'MOBA',          'icon_url' => '/games/wild_rift.png', 'status' => 'aktif'],
            ['id' => 10, 'nama_game' => 'Clash of Clans',      'kategori' => 'Strategy',      'icon_url' => '/games/clash_of_clans.png', 'status' => 'aktif'],
            ['id' => 11, 'nama_game' => 'Clash Royale',        'kategori' => 'Strategy',      'icon_url' => '/games/clash_royale.png', 'status' => 'aktif'],
            ['id' => 12, 'nama_game' => 'Brawl Stars',         'kategori' => 'Action',        'icon_url' => '/games/brawl_stars.png', 'status' => 'aktif'],
            ['id' => 13, 'nama_game' => 'Pokémon Unite',       'kategori' => 'MOBA',          'icon_url' => '/games/pokemon_unite.png', 'status' => 'aktif'],
            ['id' => 14, 'nama_game' => 'Roblox',             'kategori' => 'Sandbox',        'icon_url' => '/games/roblox.png', 'status' => 'aktif'],
            ['id' => 15, 'nama_game' => 'Ragnarok M',          'kategori' => 'MMORPG',        'icon_url' => '/games/ragnarok_m.png', 'status' => 'aktif'],
            ['id' => 16, 'nama_game' => 'Rise of Kingdoms',    'kategori' => 'Strategy',      'icon_url' => '/games/rise_of_kingdoms.png', 'status' => 'aktif'],
            ['id' => 17, 'nama_game' => 'Tower of Fantasy',    'kategori' => 'RPG',           'icon_url' => '/games/tower_of_fantasy.png', 'status' => 'aktif'],
            ['id' => 18, 'nama_game' => 'Stumble Guys',        'kategori' => 'Party',         'icon_url' => '/games/stumble_guys.png', 'status' => 'aktif'],
            ['id' => 19, 'nama_game' => 'One Piece Bounty',    'kategori' => 'Action',        'icon_url' => '/games/one_piece_bounty.png', 'status' => 'aktif'],
            ['id' => 20, 'nama_game' => 'Fortnite',           'kategori' => 'Battle Royale', 'icon_url' => '/games/fortnite.png', 'status' => 'aktif'],
        ];

        DB::table('games')->insert($games);

        // ── 2. SEED DATA PRODUK ─────────────────────────────────────
        $produk = [
            // Mobile Legends (game_id = 1)
            ['id' => 1, 'game_id' => 1, 'nama_produk' => '3 Diamond',            'jumlah_diamond' => 3,    'harga' => 1000,     'biaya_admin' => 0],
            ['id' => 2, 'game_id' => 1, 'nama_produk' => '86 Diamond',          'jumlah_diamond' => 86,   'harga' => 19000,  'biaya_admin' => 1000],
            ['id' => 3, 'game_id' => 1, 'nama_produk' => '172 Diamond',        'jumlah_diamond' => 172,   'harga' => 38000,  'biaya_admin' => 1000],
            ['id' => 4, 'game_id' => 1, 'nama_produk' => '257 Diamond',        'jumlah_diamond' => 257,   'harga' => 57000,  'biaya_admin' => 1000],
            ['id' => 5, 'game_id' => 1, 'nama_produk' => '344 Diamond',        'jumlah_diamond' => 344,   'harga' => 75000,  'biaya_admin' => 1000],
            ['id' => 6, 'game_id' => 1, 'nama_produk' => '514 Diamond',        'jumlah_diamond' => 514,   'harga' => 113000, 'biaya_admin' => 1000],
            ['id' => 7, 'game_id' => 1, 'nama_produk' => '706 Diamond',        'jumlah_diamond' => 706,   'harga' => 153000, 'biaya_admin' => 1500],
            ['id' => 8, 'game_id' => 1, 'nama_produk' => '878 Diamond',        'jumlah_diamond' => 878,   'harga' => 190000, 'biaya_admin' => 1500],
            ['id' => 9, 'game_id' => 1, 'nama_produk' => '1412 Diamond',      'jumlah_diamond' => 1412,  'harga' => 304000, 'biaya_admin' => 2000],
            ['id' => 10, 'game_id' => 1, 'nama_produk' => '2195 Diamond',      'jumlah_diamond' => 2195,  'harga' => 471000, 'biaya_admin' => 2000],
            ['id' => 11, 'game_id' => 1, 'nama_produk' => 'Weekly Diamond Pass',  'jumlah_diamond' => 0,     'harga' => 29000,  'biaya_admin' => 1000],
            ['id' => 12, 'game_id' => 1, 'nama_produk' => 'Twilight Pass',        'jumlah_diamond' => 0,     'harga' => 89000,  'biaya_admin' => 2000],

            // PUBG Mobile (game_id = 2)
            ['id' => 13, 'game_id' => 2, 'nama_produk' => '4 UC',                 'jumlah_diamond' => 4,    'harga' => 1000,     'biaya_admin' => 0],
            ['id' => 14, 'game_id' => 2, 'nama_produk' => '60 UC',               'jumlah_diamond' => 60,   'harga' => 16000,  'biaya_admin' => 1000],
            ['id' => 15, 'game_id' => 2, 'nama_produk' => '325 UC',             'jumlah_diamond' => 325,   'harga' => 76000,  'biaya_admin' => 1000],
            ['id' => 16, 'game_id' => 2, 'nama_produk' => '660 UC',             'jumlah_diamond' => 660,   'harga' => 149000, 'biaya_admin' => 1500],
            ['id' => 17, 'game_id' => 2, 'nama_produk' => '1800 UC',           'jumlah_diamond' => 1800,  'harga' => 399000, 'biaya_admin' => 2000],
            ['id' => 18, 'game_id' => 2, 'nama_produk' => '3850 UC',           'jumlah_diamond' => 3850,  'harga' => 799000, 'biaya_admin' => 2500],
            ['id' => 19, 'game_id' => 2, 'nama_produk' => '8100 UC',           'jumlah_diamond' => 8100,  'harga' => 1599000, 'biaya_admin' => 5000],

            // Free Fire (game_id = 3)
            ['id' => 20, 'game_id' => 3, 'nama_produk' => '5 Diamond',            'jumlah_diamond' => 5,    'harga' => 1000,     'biaya_admin' => 0],
            ['id' => 21, 'game_id' => 3, 'nama_produk' => '70 Diamond',          'jumlah_diamond' => 70,   'harga' => 14000,  'biaya_admin' => 1000],
            ['id' => 22, 'game_id' => 3, 'nama_produk' => '140 Diamond',        'jumlah_diamond' => 140,   'harga' => 27000,  'biaya_admin' => 1000],
            ['id' => 23, 'game_id' => 3, 'nama_produk' => '355 Diamond',        'jumlah_diamond' => 355,   'harga' => 68000,  'biaya_admin' => 1000],
            ['id' => 24, 'game_id' => 3, 'nama_produk' => '720 Diamond',        'jumlah_diamond' => 720,   'harga' => 136000, 'biaya_admin' => 1500],
            ['id' => 25, 'game_id' => 3, 'nama_produk' => '1450 Diamond',      'jumlah_diamond' => 1450,  'harga' => 270000, 'biaya_admin' => 2000],
            ['id' => 26, 'game_id' => 3, 'nama_produk' => '2180 Diamond',      'jumlah_diamond' => 2180,  'harga' => 405000, 'biaya_admin' => 2000],

            // Genshin Impact (game_id = 4)
            ['id' => 27, 'game_id' => 4, 'nama_produk' => '60 Genesis Crystal',  'jumlah_diamond' => 60,   'harga' => 15000,  'biaya_admin' => 1000],
            ['id' => 28, 'game_id' => 4, 'nama_produk' => '300 Genesis Crystal', 'jumlah_diamond' => 300,   'harga' => 75000,  'biaya_admin' => 1000],
            ['id' => 29, 'game_id' => 4, 'nama_produk' => '980 Genesis Crystal', 'jumlah_diamond' => 980,   'harga' => 240000, 'biaya_admin' => 2000],
            ['id' => 30, 'game_id' => 4, 'nama_produk' => '1980 Genesis Crystal','jumlah_diamond' => 1980,  'harga' => 480000, 'biaya_admin' => 2000],
            ['id' => 31, 'game_id' => 4, 'nama_produk' => '3280 Genesis Crystal','jumlah_diamond' => 3280,  'harga' => 780000, 'biaya_admin' => 3000],
            ['id' => 32, 'game_id' => 4, 'nama_produk' => '6480 Genesis Crystal','jumlah_diamond' => 6480,  'harga' => 1500000, 'biaya_admin' => 5000],

            // Honkai: Star Rail (game_id = 5)
            ['id' => 33, 'game_id' => 5, 'nama_produk' => '60 Oneiric Shard',    'jumlah_diamond' => 60,   'harga' => 15000,  'biaya_admin' => 1000],
            ['id' => 34, 'game_id' => 5, 'nama_produk' => '300 Oneiric Shard',  'jumlah_diamond' => 300,   'harga' => 75000,  'biaya_admin' => 1000],
            ['id' => 35, 'game_id' => 5, 'nama_produk' => '980 Oneiric Shard',  'jumlah_diamond' => 980,   'harga' => 240000, 'biaya_admin' => 2000],
            ['id' => 36, 'game_id' => 5, 'nama_produk' => '1980 Oneiric Shard', 'jumlah_diamond' => 1980,  'harga' => 480000, 'biaya_admin' => 2000],
            ['id' => 37, 'game_id' => 5, 'nama_produk' => '3280 Oneiric Shard', 'jumlah_diamond' => 3280,  'harga' => 780000, 'biaya_admin' => 3000],

            // Clash of Clans (game_id = 10)
            ['id' => 38, 'game_id' => 10, 'nama_produk' => '80 Gems',            'jumlah_diamond' => 80,   'harga' => 15000,  'biaya_admin' => 1000],
            ['id' => 39, 'game_id' => 10, 'nama_produk' => '500 Gems',          'jumlah_diamond' => 500,   'harga' => 82000,  'biaya_admin' => 1000],
            ['id' => 40, 'game_id' => 10, 'nama_produk' => '1200 Gems',        'jumlah_diamond' => 1200,  'harga' => 195000, 'biaya_admin' => 1500],
            ['id' => 41, 'game_id' => 10, 'nama_produk' => '2500 Gems',        'jumlah_diamond' => 2500,  'harga' => 399000, 'biaya_admin' => 2000],
            ['id' => 42, 'game_id' => 10, 'nama_produk' => '6500 Gems',        'jumlah_diamond' => 6500,  'harga' => 975000, 'biaya_admin' => 3000],

            // Roblox (game_id = 14)
            ['id' => 43, 'game_id' => 14, 'nama_produk' => '400 Robux',         'jumlah_diamond' => 400,   'harga' => 75000,  'biaya_admin' => 1000],
            ['id' => 44, 'game_id' => 14, 'nama_produk' => '800 Robux',         'jumlah_diamond' => 800,   'harga' => 149000, 'biaya_admin' => 1500],
            ['id' => 45, 'game_id' => 14, 'nama_produk' => '1700 Robux',       'jumlah_diamond' => 1700,  'harga' => 299000, 'biaya_admin' => 2000],
            ['id' => 46, 'game_id' => 14, 'nama_produk' => '4500 Robux',       'jumlah_diamond' => 4500,  'harga' => 749000, 'biaya_admin' => 3000],

            // Fortnite (game_id = 20)
            ['id' => 47, 'game_id' => 20, 'nama_produk' => '1000 V-Bucks',     'jumlah_diamond' => 1000,  'harga' => 120000, 'biaya_admin' => 1500],
            ['id' => 48, 'game_id' => 20, 'nama_produk' => '2800 V-Bucks',     'jumlah_diamond' => 2800,  'harga' => 300000, 'biaya_admin' => 2000],
            ['id' => 49, 'game_id' => 20, 'nama_produk' => '5000 V-Bucks',     'jumlah_diamond' => 5000,  'harga' => 500000, 'biaya_admin' => 2500],
            ['id' => 50, 'game_id' => 20, 'nama_produk' => '13500 V-Bucks',   'jumlah_diamond' => 13500, 'harga' => 1200000, 'biaya_admin' => 5000],
        ];

        DB::table('produk')->insert($produk);

        // ── 3. SEED DATA METODE PEMBAYARAN ─────────────────────────
        $metode = [
            ['id' => 1, 'nama' => 'DANA',          'tipe' => 'ewallet',    'status' => 'aktif', 'logo_url' => null],
            ['id' => 2, 'nama' => 'OVO',           'tipe' => 'ewallet',    'status' => 'aktif', 'logo_url' => null],
            ['id' => 3, 'nama' => 'GoPay',         'tipe' => 'ewallet',    'status' => 'aktif', 'logo_url' => null],
            ['id' => 4, 'nama' => 'QRIS',          'tipe' => 'ewallet',    'status' => 'aktif', 'logo_url' => null],
            ['id' => 5, 'nama' => 'ShopeePay',     'tipe' => 'ewallet',    'status' => 'aktif', 'logo_url' => null],
            ['id' => 6, 'nama' => 'LinkAja',       'tipe' => 'ewallet',    'status' => 'aktif', 'logo_url' => null],
            ['id' => 7, 'nama' => 'Transfer BCA',  'tipe' => 'transfer',   'status' => 'aktif', 'logo_url' => null],
            ['id' => 8, 'nama' => 'Transfer BNI',  'tipe' => 'transfer',   'status' => 'aktif', 'logo_url' => null],
            ['id' => 9, 'nama' => 'Transfer BRI',  'tipe' => 'transfer',   'status' => 'aktif', 'logo_url' => null],
            ['id' => 10, 'nama' => 'Transfer Mandiri', 'tipe' => 'transfer', 'status' => 'aktif', 'logo_url' => null],
            ['id' => 11, 'nama' => 'Indomaret',     'tipe' => 'minimarket', 'status' => 'aktif', 'logo_url' => null],
            ['id' => 12, 'nama' => 'Alfamart',      'tipe' => 'minimarket', 'status' => 'aktif', 'logo_url' => null],
        ];

        DB::table('metode_pembayaran')->insert($metode);

        // ── 4. SEED DEFAULT ADMIN ACCOUNT ──────────────────────────
        DB::table('users')->insert([
            'id' => 1,
            'nama' => 'Admin HaensUp',
            'email' => 'admin@haensup.com',
            'password' => Hash::make('admin123'),
            'no_hp' => '081234567890',
            'role' => 'admin',
            'saldo' => 1000000000,
        ]);
    }
}
