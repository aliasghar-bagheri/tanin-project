<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class ProcessBuy extends Model
{
    use HasFactory;

    protected $table = 'process_buys';

    protected $fillable = [
        'inquiry_id',
        'name',
        'description',
        'is_complete',
        'step',
        'file_urls',
        'value',
        'assigned_user_id',
    ];

    protected $casts = [
        'file_urls' => 'array',
    ];

    protected $appends = [
        'file_links',
        'assigned_user_name',
        'file_info',
        'file_count',
        'is_completed'
    ];

    /**
     * Get the file links accessor.
     */
    public function getFileLinksAttribute(): array
    {
        $links = [];
        if ($this->file_urls && is_array($this->file_urls)) {
            foreach ($this->file_urls as $fileUrl) {
                $links[] = url($fileUrl);
            }
        }
        return $links;
    }

    /**
     * Get the assigned user name accessor.
     */
    public function getAssignedUserNameAttribute(): ?string
    {
        return $this->user ? $this->user->name : null;
    }

    /**
     * Get the inquiry that owns the process buy.
     */
    public function inquiry(): BelongsTo
    {
        return $this->belongsTo(Inquiry::class);
    }

    /**
     * Get the user assigned to this process item.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_user_id');
    }

    /**
     * Get file information with names and sizes
     */
    public function getFileInfoAttribute(): array
    {
        $fileInfo = [];
        if ($this->file_urls && is_array($this->file_urls)) {
            foreach ($this->file_urls as $fileUrl) {
                $filePath = public_path($fileUrl);
                $fileName = basename($fileUrl);
                
                // Extract original name without timestamp and unique ID
                $originalName = preg_replace('/^\d+_[a-f0-9]+_/', '', $fileName);
                
                $fileInfo[] = [
                    'file_name' => $fileName,
                    'original_name' => $originalName,
                    'url' => url($fileUrl),
                    'size' => file_exists($filePath) ? filesize($filePath) : 0,
                    'exists' => file_exists($filePath),
                ];
            }
        }
        return $fileInfo;
    }

    /**
     * Check if a specific file exists in this ProcessBuy
     */
    public function hasFile(string $fileName): bool
    {
        if (!$this->file_urls || !is_array($this->file_urls)) {
            return false;
        }
        
        $fileToCheck = 'files/process_buy/' . $fileName;
        return in_array($fileToCheck, $this->file_urls);
    }

    /**
     * Get the count of files
     */
    public function getFileCountAttribute(): int
    {
        return $this->file_urls ? count($this->file_urls) : 0;
    }

    /**
     * Check if the process is completed (returns boolean for easier usage)
     */
    public function getIsCompletedAttribute(): bool
    {
        return $this->is_complete === 'true';
    }

    /**
     * Mark process as completed
     */
    public function markAsCompleted(): void
    {
        $this->update(['is_complete' => 'true']);
    }

    /**
     * Mark process as not completed
     */
    public function markAsNotCompleted(): void
    {
        $this->update(['is_complete' => 'false']);
    }

    /**
     * Scope to get only completed processes
     */
    public function scopeCompleted($query)
    {
        return $query->where('is_complete', 'true');
    }

    /**
     * Scope to get only not completed processes
     */
    public function scopeNotCompleted($query)
    {
        return $query->where('is_complete', 'false');
    }
}
