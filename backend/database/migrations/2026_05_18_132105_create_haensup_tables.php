<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. GAMES
        Schema::create('games', function (Blueprint $table) {
            $table->id();
            $table->string('nama_game')->unique();
            $table->string('kategori');
            $table->string('icon_url');
            $table->string('status')->default('aktif');
            $table->timestamps();
        });

        // 2. PRODUK
        Schema::create('produk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('game_id')->constrained('games')->onDelete('cascade');
            $table->string('nama_produk');
            $table->integer('jumlah_diamond');
            $table->integer('harga');
            $table->integer('biaya_admin')->default(0);
            $table->string('status')->default('aktif');
            $table->timestamps();
            $table->unique(['game_id', 'nama_produk']); // Kombinasi game & produk harus unik
        });

        // 3. METODE PEMBAYARAN
        Schema::create('metode_pembayaran', function (Blueprint $table) {
            $table->id();
            $table->string('nama')->unique();
            $table->string('tipe');
            $table->string('status')->default('aktif');
            $table->string('logo_url')->nullable();
            $table->timestamps();
        });

        // 4. TRANSAKSI
        Schema::create('transaksi', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
            $table->foreignId('produk_id')->constrained('produk')->onDelete('cascade');
            $table->string('id_game');
            $table->string('server_game')->nullable();
            $table->string('metode_pembayaran');
            $table->integer('total_bayar');
            $table->string('kode_transaksi')->unique();
            $table->string('status')->default('pending');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transaksi');
        Schema::dropIfExists('metode_pembayaran');
        Schema::dropIfExists('produk');
        Schema::dropIfExists('games');
    }
};
