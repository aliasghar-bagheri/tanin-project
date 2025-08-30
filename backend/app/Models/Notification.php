<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    use HasFactory;

    public $timestamps = false;
    protected $fillable = [
        'inquiry_id',
        'user_id',
        'to_user_id',
        'unit_id',
    ];


    /**
     * Get the inquiry associated with the notification.
     */
    public function inquiry()
    {
        return $this->belongsTo(Inquiry::class);
    }

    /**
     * Get the user associated with the notification.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the unit associated with the notification.
     */
    public function unit()
    {
        return $this->belongsTo(Unit::class);
    }
}
