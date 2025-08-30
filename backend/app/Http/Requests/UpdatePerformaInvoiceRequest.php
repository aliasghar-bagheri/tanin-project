<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePerformaInvoiceRequest extends FormRequest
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
            'commodity_code' => 'nullable|exists:commodity,id',
            'count' => 'nullable|numeric',
            'unit' => 'nullable|string',
            'amount' => 'nullable|numeric',
            'total_amount' => 'nullable|numeric',
            'discount_amount' => 'nullable|numeric',
            'after_discount_amount' => 'nullable|numeric',
        ];
    }
}
