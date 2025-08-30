<?php

namespace App\Http\Controllers;

use App\Http\Requests\AddGroupMemberRequest;
use App\Http\Requests\RemoveGroupMemberRequest;
use App\Models\Group;
use App\Models\UserGroup;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserGroupController extends Controller
{
    /**
     * Add members to a group
     * 
     * @param AddGroupMemberRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function addMembers(AddGroupMemberRequest $request)
    {
        $group = Group::findOrFail($request->group_id);
        
        // Add new members
        $group->users()->attach($request->user_ids);
        
        return response()->json([
            'status' => 'success',
            'message' => ' کاربر اضافه شد',
            'group' => $group->load('users')
        ]);
    }
    
    /**
     * Remove a member from a group
     * 
     * @param RemoveGroupMemberRequest $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function removeMember(RemoveGroupMemberRequest $request)
    {
        $group = Group::findOrFail($request->group_id);
        
        // Remove the member
        $group->users()->detach($request->user_id);
        
        return response()->json([
            'status' => 'success',
            'message' => ' کاربر حذف شد'
        ]);
    }
    
    /**
     * Get all users in a group
     * 
     * @param Request $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function getGroupUsers(Request $request)
    {
        // Check if user is a member of the group
        if (!Auth::user()->groups()->where('group_id', $request->group_id)->exists()) {
            return response()->json([
                'status' => 'error',
                'message' => 'کاربر عضو گروه نیست'
            ], 403);
        }
        $validator = validator($request->all(), [
            'group_id' => 'required|integer|exists:group_chat,id',
        ]);
        
        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => $validator->errors()
            ], 422);
        }
        
        $group = Group::findOrFail($request->group_id);

        
        $users = $group->users()->get();
        
        return response()->json([
            'status' => 'success',
            'users' => $users,
            'count' => $users->count()
        ]);
    }
}