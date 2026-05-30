<?php

namespace App\Http\Controllers;

use App\Models\Game;
use Illuminate\Http\Request;

class GameController extends Controller
{
    // Get semua games (status aktif saja)
    public function index()
    {
        $games = Game::where('status', 'aktif')
            ->orderBy('nama_game')
            ->select('id', 'nama_game as name', 'icon_url', 'kategori as category', 'status')
            ->get();

        return response()->json($games);
    }

    // Get game by ID
    public function show($id)
    {
        $game = Game::select('id', 'nama_game as name', 'icon_url', 'kategori as category', 'status')
            ->find($id);

        if (!$game) {
            return response()->json(['message' => 'Game tidak ditemukan'], 404);
        }

        return response()->json($game);
    }
}
