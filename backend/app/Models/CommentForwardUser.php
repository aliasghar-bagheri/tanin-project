<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CommentForwardUser extends Model
{
    protected $table = 'comment_forward_users';
    protected $fillable = [
        'comment_id',
        'user_id'
    ];
    public function comment()
    {
        return $this->belongsTo(Comment::class);
    }
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
