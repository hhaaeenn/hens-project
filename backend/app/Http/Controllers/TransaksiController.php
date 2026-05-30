<?php

namespace App\Http\Controllers;

use App\Models\Transaksi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransaksiController extends Controller
{
    // Buat transaksi baru
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'produk_id' => 'required|exists:produk,id',
            'id_game' => 'required|string',
            'total_bayar' => 'required|integer',
            'user_id' => 'nullable|exists:users,id',
            'server_game' => 'nullable|string',
            'metode_pembayaran' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => 'Data transaksi tidak lengkap', 'errors' => $validator->errors()], 400);
        }

        // Generate kode transaksi unik (e.g. TRX-XXXXXX)
        $kode = 'TRX-' . strtoupper(base_convert(time(), 10, 36));

        $transaksi = Transaksi::create([
            'user_id' => $request->user_id,
            'produk_id' => $request->produk_id,
            'id_game' => $request->id_game,
            'server_game' => $request->server_game,
            'metode_pembayaran' => $request->metode_pembayaran,
            'total_bayar' => $request->total_bayar,
            'kode_transaksi' => $kode,
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Transaksi berhasil dibuat',
            'kode_transaksi' => $kode,
            'transaksi_id' => $transaksi->id
        ], 201);
    }

    // Get transaksi by user_id
    public function getByUser($userId)
    {
        $transactions = Transaksi::with(['produk.game'])
            ->where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($t) {
                return [
                    'id' => $t->id,
                    'kode_transaksi' => $t->kode_transaksi,
                    'id_game' => $t->id_game,
                    'server_game' => $t->server_game,
                    'metode_pembayaran' => $t->metode_pembayaran,
                    'status' => $t->status,
                    'total_bayar' => $t->total_bayar,
                    'created_at' => $t->created_at ? $t->created_at->toIso8601String() : null,
                    'nama_produk' => $t->produk->nama_produk ?? null,
                    'jumlah_diamond' => $t->produk->jumlah_diamond ?? null,
                    'nama_game' => $t->produk->game->nama_game ?? null,
                ];
            });

        return response()->json($transactions);
    }
}
