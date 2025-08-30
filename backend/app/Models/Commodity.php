<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Commodity extends Model
{
    use HasFactory;

    // Specify the table associated with the model
    protected $table = 'commodity';

    // Specify the fillable fields
    protected $fillable = [
        'persian_name',
        'english_name',
        'brand',
        'tecnical_code', // Consider correcting to 'technical_code' if there's a typo
        'type',
        'count',
        'accept_technical',
        'description',
        'inquiry_id',

    ];
// Commodity.php
public function inquiry()
{
    return $this->belongsTo(Inquiry::class, 'inquiry_id');
}

}
