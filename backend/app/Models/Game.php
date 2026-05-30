<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Game extends Model
{
    protected $table = 'games';

    protected $fillable = [
        'nama_game',
        'kategori',
        'icon_url',
        'status',
    ];

    public function products()
    {
        return $this->hasMany(Produk::class, 'game_id');
    }
}
