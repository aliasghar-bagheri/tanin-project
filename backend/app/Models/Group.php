<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Group extends Model
{
    protected $table = 'group_chat';
    
    protected $fillable = [
        'name',
        'description',
        'creator_id',
        'image'
    ];

    /**
     * Get the users that belong to this group
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'user_group', 'group_id', 'user_id');
    }

    /**
     * Get the messages sent to this group
     */
    public function messages(): HasMany
    {
        return $this->hasMany(Message::class, 'to_id')->where('type', 'public');
    }

    /**
     * Get the user who created this group
     */
    public function creator()
    {
        return $this->belongsTo(User::class, 'creator_id');
    }
} 