<?php

namespace App\Http\Controllers;

use App\Models\Produk;
use Illuminate\Http\Request;

class ProdukController extends Controller
{
    // Get semua produk berdasarkan game_id
    public function getByGame($gameId)
    {
        $products = Produk::where('game_id', $gameId)
            ->where('status', 'aktif')
            ->orderBy('harga', 'asc')
            ->select('id', 'nama_produk as name', 'jumlah_diamond', 'harga as price', 'biaya_admin', 'status')
            ->get();

        return response()->json($products);
    }
}
