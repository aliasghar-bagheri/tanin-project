<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;

class UnitUser extends Pivot
{
    protected $table = 'unit_user';

    protected $fillable = [
        'user_id',
        'unit_id'
        ];

    public $timestamps = true;
}
