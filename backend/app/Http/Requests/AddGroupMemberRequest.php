<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Models\Group;

class AddGroupMemberRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // $groupId = $this->group_id;
        // $user = Auth::user();
        
        // // Check if user is a member of the group
        // return $user && $user->groups()->where('group_id', $groupId)->exists();
    
    return true;
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'group_id' => 'required|integer|exists:group_chat,id',
            'user_ids' => 'required|array',
            'user_ids.*' => 'integer|exists:users,id'
        ];
    }
    
    /**
     * Get custom error messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'group_id.required' => 'Group ID is required',
            'group_id.exists' => 'Group does not exist',
            'user_ids.required' => 'You must select at least one user',
            'user_ids.*.exists' => 'One or more selected users do not exist',
        ];
    }
}