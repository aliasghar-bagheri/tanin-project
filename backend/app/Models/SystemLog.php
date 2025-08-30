<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SystemLog extends Model
{
    use HasFactory;

    protected $table = "system_logs";
    public $timestamps = false;
    protected $fillable = [
        'user_name', // Note: You might want to correct this to 'user_name' for clarity
        'description',
        'type',
        // 'date_time',
        'created_at'
    ];
    

    /**
     * Get the creation timestamp.
     *
     * @return string
     */
    public function getCreatedAtAttribute($value)
    {
        return \Carbon\Carbon::parse($value)->format('Y-m-d H:i:s');
    }

    /**
     * Get the updated timestamp.
     *
     * @return string
     */
    public function getUpdatedAtAttribute($value)
    {
        return null;
        // return \Carbon\Carbon::parse($value)->format('Y-m-d H:i:s');
    }
}
