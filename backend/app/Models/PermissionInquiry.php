<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PermissionInquiry extends Model
{
    use HasFactory;

    // Specify the table associated with the model
    protected $table = 'permission_inquiry';

    // Specify the fillable fields
    protected $fillable = [
        'inquiry_id',
        'user_id',
    ];

    // Define the relationship with the Inquiry model
    public function inquiry()
    {
        return $this->belongsTo(Inquiry::class);
    }

    // Define the relationship with the User model
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
