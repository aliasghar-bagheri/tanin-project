<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateUserRequest extends FormRequest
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
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,' . $this->user->id,
            'password' => 'nullable|string|min:8',
            'roles' => 'sometimes|in:general_manager,business_manager,accounting_manager,inquiry_expert,accounting_expert,business_expert',
            'profile' => 'sometimes|nullable',
            // 'profile' => 'sometimes|nullable|file|mimes:jpeg,png,jpg,gif|max:2048',
            'unit_id' => 'sometimes|nullable|exists:units,id',
            'phone' => 'sometimes|string|max:11',
            // 'start_date' => 'sometimes|date',
            'working_hour' => 'sometimes|string',
            'job'=>'sometimes',
        ];
    }
} 