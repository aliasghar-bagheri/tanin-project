<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InquriyCategory extends Model
{
      protected $table = 'inquiry_categories';
    
    protected $fillable = [
      'name',
      'description',
      'status'
    ];
   public function inquiries()
    {
        return $this->hasMany(Inquiry::class);
    }

  }
