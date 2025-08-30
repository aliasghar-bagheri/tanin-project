<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CommodityService extends Model
{
    use HasFactory;

    // Specify the table associated with the model
    protected $table = 'commodity_service';

    // Specify the fillable fields
    protected $fillable = [
        'inquiry_id',
        'commodity_name',
        'count',
        'commodity_unit',
        'price',
        'total_price',
        'discount_price',
        'befor_discount_price',
        'tax',
        'file_price',
        'description',
    ];

    // Define the relationship with the Inquiry model
    public function inquiry()
    {
        return $this->belongsTo(Inquiry::class);
    }
}
