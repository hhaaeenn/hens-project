<?php

namespace App\Http\Controllers;

use App\Models\MetodePembayaran;
use Illuminate\Http\Request;

class PembayaranController extends Controller
{
    // Get semua metode pembayaran aktif
    public function index()
    {
        $methods = MetodePembayaran::where('status', 'aktif')
            ->orderBy('tipe')
            ->orderBy('nama')
            ->select('id', 'nama as name', 'tipe', 'logo_url')
            ->get();

        return response()->json($methods);
    }
}
