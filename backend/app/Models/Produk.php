<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Produk extends Model
{
    protected $table = 'produk';

    protected $fillable = [
        'game_id',
        'nama_produk',
        'jumlah_diamond',
        'harga',
        'biaya_admin',
        'status',
    ];

    public function game()
    {
        return $this->belongsTo(Game::class, 'game_id');
    }
}
