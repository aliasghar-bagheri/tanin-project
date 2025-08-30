<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Tax extends Model
{
    use HasFactory;

    // Specify the table associated with the model
    protected $table = 'tax';

    // Specify the fillable fields
    protected $fillable = [
        'amount',
    ];

    /**
     * Get the current tax amount
     * Since we only have one row, we'll get the first record
     */
    public static function getCurrentTax()
    {
        return self::first()->amount ?? 10;
    }

    /**
     * Update the tax amount
     * Since we only have one row, we'll update the first record
     */
    public static function updateTax($amount)
    {
        $tax = self::first();
        if ($tax) {
            $tax->update(['amount' => $amount]);
        }
        return $tax;
    }
}
