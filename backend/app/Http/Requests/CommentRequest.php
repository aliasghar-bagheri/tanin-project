<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CommentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'answer_id' => 'required|exists:answers,id',
            // 'font_type' => 'nullable|string',
            'forward_to' => 'required|string',
            'forward_user' => 'required|array',
            'forward_user.*' => 'required|exists:users,id',
            'description' => 'required|string'
        ];
    }
} 