<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\GameController;
use App\Http\Controllers\ProdukController;
use App\Http\Controllers\PembayaranController;
use App\Http\Controllers\TransaksiController;

// ─── TEST ENDPOINT ──────────────────────────────────────────────────────────
Route::get('/test', function () {
    return response()->json([
        'message' => '✅ Backend HaensUp berjalan (Laravel)!',
        'db' => config('database.connections.mysql.database')
    ]);
});

// ─── AUTH ────────────────────────────────────────────────────────────────────
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// ─── GAMES ───────────────────────────────────────────────────────────────────
Route::get('/games', [GameController::class, 'index']);
Route::get('/games/{id}', [GameController::class, 'show']);

// ─── PRODUK ──────────────────────────────────────────────────────────────────
Route::get('/produk/game/{gameId}', [ProdukController::class, 'getByGame']);

// ─── METODE PEMBAYARAN ────────────────────────────────────────────────────────
Route::get('/pembayaran', [PembayaranController::class, 'index']);

// ─── TRANSAKSI ────────────────────────────────────────────────────────────────
Route::post('/transaksi', [TransaksiController::class, 'store']);
Route::get('/transaksi/user/{userId}', [TransaksiController::class, 'getByUser']);

// Default user details route
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');
