<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InquiryBrands extends Model
{
    protected $table = 'inquiry_brands';
    protected $fillable = [
        'inquiry_id',
        'brand_id'
    ];

    public function inquiry()
    {
        return $this->belongsTo(Inquiry::class, 'inquiry_id');
    }
    public function brand()
    {
        return $this->belongsTo(Brand::class, 'brand_id');
    }
}
