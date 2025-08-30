<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Unit extends Model
{
    use HasFactory;

    // Specify the table name explicitly (optional, only if different from convention)
    protected $table = 'units';

    // Define the fields that can be mass-assigned
    protected $fillable = [
        'name',
    ];
    
    public function users()
{
    return $this->belongsToMany(User::class, 'unit_user');
}

}
