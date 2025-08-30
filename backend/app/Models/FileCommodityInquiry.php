<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FileCommodityInquiry extends Model
{
    use HasFactory;

    // Specify the table associated with the model
    protected $table = 'file_commodity_inquiry';

    // Specify the fillable fields
    protected $fillable = [
        'commodity_inquiry_id',
        'inquiry_id',
        'file',
    ];

    // Define the relationship with the CommodityInquiry model
    public function commodityInquiry()
    {
        return $this->belongsTo(CommodityInquiry::class);
    }

    // Define the relationship with the Inquiry model
    public function inquiry()
    {
        return $this->belongsTo(Inquiry::class);
    }
}
