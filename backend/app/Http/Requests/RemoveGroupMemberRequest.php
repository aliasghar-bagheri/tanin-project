<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use App\Models\Group;

class RemoveGroupMemberRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        // $groupId = $this->group_id;
        // $user = Auth::user();
        // $group = Group::find($groupId);
        
        // if (!$group) {
        //     return false;
        // }
        
        // // Only group creator can remove members
        // return $user && $group->creator_id == $user->id;
        return true;
    
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'group_id' => 'required|integer|exists:group_chat,id',
            'user_id' => 'required|integer|exists:users,id',
        ];
    }
    
    /**
     * Configure the validator instance.
     */
    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            $group = Group::find($this->group_id);
            
            // Cannot remove the creator
            if ($this->user_id == $group->creator_id) {
                $validator->errors()->add('user_id', 'Cannot remove the group creator');
            }
        });
    }
    
    /**
     * Get custom error messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'group_id.required' => 'Group ID is required',
            'group_id.exists' => 'Group does not exist',
            'user_id.required' => 'User ID is required',
            'user_id.exists' => 'User does not exist',
        ];
    }
}