<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProformaInvoice extends Model
{
    use HasFactory;

    // Specify the table associated with the model
    protected $table = 'proforma_invoice';

    // Specify the fillable fields
    protected $fillable = [
        'inquiry_id',
        'commodity_code',
        'code',
        'count',
        'unit',
        'amount',
        'total_amount',
        'discount_amount',
        'after_discount_amount',
        'tax',
        'final_amount',
        'created_at',
        'updated_at',
    ];

    // Define the relationship with the Inquiry model
    public function inquiry()
    {
        return $this->belongsTo(Inquiry::class);
    }
}
