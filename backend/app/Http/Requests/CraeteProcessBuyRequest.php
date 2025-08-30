<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CraeteProcessBuyRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'inquiry_id' => 'required|exists:inquiry,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'is_complete' => 'required|in:true,false',
            'step' => 'required|integer',
            'files' => 'nullable|array',
            'files.*' => 'file|mimes:pdf,doc,docx,xlsx,xls,txt,jpg,jpeg,png,gif|max:10240', // 10MB max per file
    
        ];
    }
}
