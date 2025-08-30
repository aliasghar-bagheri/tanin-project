<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMessageRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // Adjust authorization logic as needed
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        
        $rules = [
    
            'type' => 'required|in:private,public',
            'message_type' => 'required|in:text,file,image',
            'reply_id' => 'nullable|integer|exists:messages,id',
        ];



        
        // Conditionally add validation for recipient_id
        if ($this->input('type') === 'public') {
            $rules['recipient_id'] = 'required|integer|exists:group_chat,id';
           
        } else {
            $rules['recipient_id'] = 'required|integer|exists:users,id';
        }
        
        // Add conditional validation based on message_type
        switch ($this->input('message_type')) {
            case 'text':
                $rules['message'] = 'required|string|max:500';
                break;
            case 'file':
                $rules['message'] = 'required|file|mimes:pdf,doc,docx,zip,rar|max:2048';
                break;
            case 'image':
                $rules['message'] = 'required|image|mimes:jpeg,png,jpg,gif|max:2048';
                break;
        }

        // Log the rules for debugging
        // Log::info('Validation Rules:', $rules);

        return $rules;
    }
}
