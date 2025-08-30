<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateCommentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'answer_id' => 'nullable|exists:answers,id',
            'forward_to' => 'nullable|string',
            'forward_user' => 'nullable|exists:users,id',
            'description' => 'nullable|string'
        ];
    }
} 