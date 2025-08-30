<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CompanyResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
  // In App\Http\Resources\CompanyResource.php
public function toArray($request)
{
    $data = parent::toArray($request);
    
    // Transform image path to a full URL if it exists
    if ($this->image) {
        $data['image'] = url('/' . $this->image);
    }
    
    return $data;
}
} 