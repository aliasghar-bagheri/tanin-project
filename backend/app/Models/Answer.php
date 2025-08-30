<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Answer extends Model
{
    use HasFactory;

    // Specify the table associated with the model
    protected $table = 'answers';

    // Specify the fillable fields
    protected $fillable = [
        'inquiry_id',
        'commodity_id',
        'offer_name_persian',
        'offer_name_english',
        'offer_brand',
        'builder_contry',
        'builder_price',
        'duration_receipt',
        'commodity_code',
        'match',
        'company_order',
        'attached',
        'description',
        'approved',
    ];

    protected $casts = [
        'approved' => 'boolean',
    ];

    // Define the relationship with the Inquiry model
    public function inquiry()
    {
        return $this->belongsTo(Inquiry::class);
    }

    // Define the relationship with the CommodityService model
    public function commodityService()
    {
        return $this->belongsTo(CommodityService::class, 'commodity_id');
    }

    // Define the relationship with the AttachedAnswer model
    public function attachedAnswers()
    {
        return $this->hasMany(AttachedAnswer::class);
    }
}
