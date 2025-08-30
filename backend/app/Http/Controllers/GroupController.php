<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreGroupRequest;
use App\Http\Requests\UpdateGroupRequest;
use App\Models\Group;
use App\Models\UserGroup;
use Illuminate\Support\Facades\Auth;
use App\Models\Message;
use SystemLog;

class GroupController extends Controller
{
    protected $system_log;
    public function __construct(SystemLog $system_log)
    {
        $this->system_log = $system_log;
    }
    // List all groups the user belongs to
    public function index()
    {
        $groups = Group::select('id', 'name', 'description', 'image')
            ->withCount('users')
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return response()->json(['status' => 'success', 'groups' => $groups]);
    }

    // Create a new group
    public function store(StoreGroupRequest $request)
    {
        // dd($request->all());
        $user = Auth::user();
        $data = $request->validated();
        $data['creator_id'] = $user->id;
        // dd($data);

        // Handle image upload if present
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('group_images', 'public');
            $data['image'] = url('/' . $imagePath);
        }


        // dd($data);
        $group = Group::create([
            'name' => $data['name'],
            'description' => $data['description'],
            'image' => $data['image'],
            'creator_id' => $data['creator_id'],
        ]);
        // dd($group);

        // Remove or comment out the dd() statement
        //dd($group);

        // Only add the creator to the group
        $group_user = UserGroup::create([
            'group_id' => $group->id,
            'user_id' => $user->id,
        ]);

        // Save the group if image was uploaded
        if ($request->hasFile('image')) {
            $group->save();
        }

        // MARK:-> save Log System
        $creator_name = Auth::user()->name;
        $group_name = $data['name'];
        $type = "ساخت گروه $group_name";
        $description = "گروه $group_name توسط $creator_name ساخته شد.";
        $this->system_log->system_log($type, $description);
        // MARK:-> end save Log System

        return response()->json(['status' => 'success', 'message' => 'گروه با موفقیت ساخته شد', 'group' => $group->load('users')]);
    }

    // Show specific group details
    public function show($id)
    {
        $group = Group::withCount('users')
            ->with('users:id,name,email,profile')
            ->findOrFail($id);

        // Add image URL to the response
        if ($group->image) {
            $group->image_url = asset('storage/' . $group->image);
        }

        // Fetch files for the group
        $files = Message::where('to_id', $id)
            ->whereIn('message_type', ['file', 'image'])
            ->get();

        // Merge files into the group object
        $group->files = $files;

        return response()->json($group);
    }

    public function update(UpdateGroupRequest $request, $id)
    {
        $group = Group::findOrFail($id);
        $user = Auth::user();

        if ($group->creator_id != $user->id) {
            return response()->json(['status' => 'error', 'message' => 'فقط سازنده میتواند گروه را ویرایش کند'], 403);
        }

        $data = $request->validated();

        // Handle image upload if present
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('group_images', 'public');
            $data['image'] = $imagePath;
        }

        $group->update($data);

        // Add image URL to the response
        if ($group->image) {
            $group->image_url = asset('storage/' . $group->image);
        }

        // MARK:-> save Log System
        $creator_name = Auth::user()->name;
        $type = "بروزرسانی گروه $group->name";
        $description = "گروه $group->name توسط $creator_name بروزرسانی شد.";
        $this->system_log->system_log($type, $description);
        // MARK:-> end save Log System

        return response()->json(['status' => 'success', 'message' => 'گروه با موفقیت به روز شد', 'group' => $group->load('users')]);
    }

    // Delete a group
    public function destroy($id)
    {
        $user = Auth::user();
        $group = Group::findOrFail($id);

        if ($group->creator_id != $user->id) {
            return response()->json(['status' => 'error', 'message' => 'فقط سازنده میتواند گروه را حذف کند'], 403);
        }


        // MARK:-> save Log System
        $creator_name = Auth::user()->name;
        $type = "حذف گروه $group->name";
        $description = "گروه $group->name توسط $creator_name حذفه شد.";
        $this->system_log->system_log($type, $description);
        // MARK:-> end save Log System

        Message::where('to_id', $id)->delete();
        $group->delete();

        return response()->json(['status' => 'success', 'message' => 'گروه با موفقیت حذف شد']);
    }
}
