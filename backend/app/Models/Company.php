<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'register_code',
        'economic_code',
        'national_code',
        'postal_code',
        'phone',
        'city',
        'state',
        'address',
        'type',
        'image',
        'description',
    ];
    /**
     * Get the social media addresses for the company.
     */
    public function socialMedia()
    {
        return $this->hasMany(SocialMedia::class);
    }

    /**
     * Get the inquiries for the company.
     */
    public function inquiries()
    {
        return $this->hasMany(Inquiry::class, 'company_id'); // Using company_id as it's in the migration
    }
}