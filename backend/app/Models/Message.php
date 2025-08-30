<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Message extends Model
{
    protected $table = 'messages';
    
    protected $fillable = [
        'from_id',
        'to_id',
        'message',
        'seen',
        'message_type',
        'user_type',
        'type',
        'reply_id'
    ];

    protected $casts = [
        'seen' => 'boolean',
    ];

    /**
     * Get the sender of the message
     */
    public function sender(): BelongsTo
    {
        return $this->belongsTo(User::class, 'from_id');
    }

    /**
     * Get the recipient user (if message is sent to a user)
     */
    public function recipientUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'to_id');
    }

    /**
     * Get the recipient group (if message is sent to a group)
     */
    public function recipientGroup(): BelongsTo
    {
        return $this->belongsTo(Group::class, 'to_id');
    }

    /**
     * Get the replied to message
     */
    public function replyTo(): BelongsTo
    {
        return $this->belongsTo(Message::class, 'reply_id');
    }
} 