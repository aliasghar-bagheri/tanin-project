<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AttachedAnswer extends Model
{
    use HasFactory;

    // Specify the table associated with the model
    protected $table = 'attached_answers';

    // Specify the fillable fields
    protected $fillable = [
        'answer_id',
        'file',
    ];

    // Define the relationship with the Answer model
    public function answer()
    {
        return $this->belongsTo(Answer::class);
    }
}
