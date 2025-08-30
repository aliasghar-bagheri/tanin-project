<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCompanyRequest extends FormRequest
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
            'name' => 'nullable|string|max:255',
            'economic_code'=>'nullable|string|max:12|unique:companies,economic_code,' . ($this->company->id ?? 'NULL'),
            'national_code'=>'nullable|string|max:11|unique:companies,national_code,' . ($this->company->id ?? 'NULL'),
            'postal_code'=>'nullable|string|max:10|unique:companies,postal_code,' . ($this->company->id ?? 'NULL'),
            'phone'=>'nullable|string|max:11',
            'register_code' => 'nullable|string|unique:companies,register_code,' . ($this->company->id ?? 'NULL'),
            'type' => ['nullable', Rule::in(['customer', 'supplier'])],
            'city' => 'nullable|string|max:255',
            'state' => 'nullable|string|max:255',
            'address' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ];
    }
}
