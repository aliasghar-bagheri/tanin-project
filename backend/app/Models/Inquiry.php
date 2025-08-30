<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Inquiry extends Model
{
    use HasFactory;

    // Specify the table associated with the model
    protected $table = 'inquiry';

    // Specify the fillable fields
    protected $fillable = [
        'number',
        'company_id', // Consider correcting to 'company_name' if there's a typo
        'expire_date_time',
        'category_id',
        'description',
        'brand_id',
        'create_date',    
        'status',    
    ];

    public function category()
    {
        return $this->belongsTo(InquriyCategory::class); // Or InquiryCategory::class if renamed
    }
    
    public function brand()
    {
        return $this->belongsTo(Brand::class); // Or InquiryCategory::class if renamed
    }
    public function commodities()
{
    return $this->hasMany(CommodityInquiry::class, 'inquiry_id');
}
    public function inquiry()
{
    return $this->belongsTo(Inquiry::class, 'inquiry_id');
}
    public function proformaInvoice()
{
    return $this->hasMany(ProformaInvoice::class, 'inquiry_id');
}
    // If you need relationships or other model methods, you can define them here.
}
