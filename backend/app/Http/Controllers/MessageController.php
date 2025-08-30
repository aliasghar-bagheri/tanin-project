<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMessageRequest;
use App\Models\Message;
use App\Models\User;
use App\Models\Group;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use App\Models\SystemLog;

class MessageController extends Controller
{

    protected $system_log;
    public function __construct(SystemLog $system_log)
    {
        $this->system_log = $system_log;
    }
    
         // MARK:-> save Log System
        /* $creator_name = Auth::user()->name;
         $group_name = $data['name'];
         $type = "ساخت گروه $group_name";
         $description = "گروه $group_name توسط $creator_name ساخته شد.";
         $this->system_log->system_log($type, $description);*/
         // MARK:-> end save Log System

         
    // List messages for a conversation
    public function index(Request $request)
    {
        $user = Auth::user();
        $request->validate([
            'type' => 'required|in:private,public',
        ]);

        $query = Message::with(['replyTo']);
      
        if ($request->type == 'private') {
            $request->validate([
                'user_id2' => 'required|exists:users,id',
            ]);

            $user_id1 = $user->id;
            $user_id2 = $request->user_id2;

            // Get messages where user1 and user2 are communicating
            $query->where(function ($q) use ($user_id1, $user_id2) {
                $q->where(function ($inner) use ($user_id1, $user_id2) {
                    $inner->where('from_id', $user_id1)
                          ->where('to_id', $user_id2);
                })->orWhere(function ($inner) use ($user_id1, $user_id2) {
                    $inner->where('from_id', $user_id2)
                          ->where('to_id', $user_id1);
                });

               
            })->where('type', 'private')
              ->where('user_type', 'user');
        } elseif ($request->type == 'public') {
            $request->validate([
                'group_id' => 'required|exists:group_chat,id',
            ]);

            // Get all messages for the specific group (sent to or from the group)
            $query->where(function ($q) use ($request) {
                $q->where('to_id', $request->group_id)
                  ->orWhere('from_id', $request->group_id);
            })
            ->where('type', 'public')
            ->where('user_type', 'group');

        }

        // Order by creation date
        $messages = $query->orderBy('created_at', 'asc')->get();

        return response()->json([
            'status' => 'success',
            'data' => $messages
        ]);
    }
    // Store a new message
    public function store(StoreMessageRequest $request)
    {
        //  dd($request->all());
        $user = Auth::user();
        // $user_id = $request->userid;
        $recipientId = $request->recipient_id;
        $type = $request->type;

        $userType = $type == 'private' ? 'user' : 'group';

        $messageData = [
            'from_id' => $user->id,
            'to_id' => $recipientId,
            'user_type' => $userType,
            'type' => $type,
            'reply_id' => $request->reply_id,
        ];
        

        
        // Handle different message types
        if ($request->message_type === 'text') {
            $messageData['message'] = $request->message;
        } elseif ($request->message_type === 'file' || $request->message_type === 'image') {
            
            // Store the file/image and get the path
            $file_path = url('/' . $request->file('message')->store('messages'));
            $messageData['message'] = $file_path;
        }

        $messageData['message_type'] = $request->message_type;
        $message = Message::create($messageData);

        // Log the message creation
       $systemLog = new SystemLog();
        $systemLog->user_id = $user->id;
        $systemLog->description = 'پیام جدید ارسال شد';
        $systemLog->type = 'create message';
        $systemLog->save();

        //create notification
        $notification = new \App\Models\Notification();
        $notification->user_id = $recipientId;
        $notification->description = 'پیام جدید از کاربر ' . $user->name;
        $notification->type = "new_message";
        $notification->to_user_id = $recipientId;
        $notification->seen = 0;
        $notification->save();


        return response()->json(['status' => 'success', 'message' => $message->load(['sender', 'replyTo'])]);
    }


    public function show($id)
    {   
        $user= Auth::user();
        $from_id = $user->id;
        $to_id = $id;
    
        $files = Message::with(['replyTo'])
            ->where(function ($q) use ($from_id, $to_id) {
                $q->where(function ($inner) use ($from_id, $to_id) {
                    $inner->where('from_id', $from_id)
                          ->where('to_id', $to_id)
                          ->whereIn('message_type', ['file', 'image']);
                })
                ->orWhere(function ($inner) use ($from_id, $to_id) {
                    $inner->where('from_id', $to_id)
                          ->where('to_id', $from_id)
                          ->whereIn('message_type', ['file', 'image']);
                });
                
            })
            ->get();
    
        return response()->json($files);
    }


    public function destroy($id)
    {
        $user = Auth::user();
        $message = Message::find($id);
        
        if (!$message) {
            return response()->json([
                'status' => 'error',
                'message' => 'Message not found'
            ], 404);
        }
        
        // Check if the authenticated user is the sender of the message
        if ($message->from_id !== $user->id) {
            return response()->json([
                'status' => 'error',
                'message' => 'کاربر میتواند فقط پیام خود را حذف کند'
            ], 403);
        }
        // Log the message deletion
        $systemLog = new SystemLog();
        $systemLog->user_id = $user->id;
        $systemLog->description = 'پیام جدید پاک شد';
        $systemLog->type = 'delete message';
        $systemLog->save();

        // Delete the message
        $message->delete();
        
        return response()->json([
            'status' => 'success',
            'message' => 'پیام با موفقیت حذف شد'
        ]);
    }


public function ListChat()
{
    // dd($request->all());
    $user = Auth::user();
    $userId = $user->id;
    // dd($userId);

    // Get unique users the current user has chatted with
    $privateChats = Message::where('type', 'private')
        ->where('user_type', 'user')
        ->where(function ($query) use ($userId) {
            $query->where('from_id', $userId)
                ->orWhere('to_id', $userId);
        })
        ->selectRaw('CASE 
                WHEN from_id = ? THEN to_id 
                ELSE from_id 
            END as chat_with_id', [$userId])
        ->distinct('chat_with_id')
        ->get()
        ->map(function ($message) {
            $chatUser = User::find($message->chat_with_id);
            
            return [
                'id' => $message->chat_with_id,
                'name' => $chatUser->name ?? 'Unknown User',
                'profile' => $chatUser->profile ?? 'null',
                'chat_type' => 'user'
            ];
            
        });

        // dd($privateChats);
    // Get public chats (groups the user is a member of)
    $groupChats = Group::select('group_chat.id', 'group_chat.name', 'group_chat.image')
        ->join('user_group', 'group_chat.id', '=', 'user_group.group_id')
        ->where('user_group.user_id', $userId)
        ->get()
        ->map(function ($group) {
            return [
                'id' => $group->id,
                'name' => $group->name,
                'profile' => $group->image ?? 'null',
                'chat_type' => 'group'
            ];
        });

    // Combine the chat lists
    $allChats = $privateChats->concat($groupChats)->values();

    return response()->json([
        'status' => 'success',
        'data' => [
            'chats' => $allChats
        ]
    ]);
}
public function deleteChat($user_id)
{
    $user = Auth::user();

    // Validate user_id exists
    if (!User::where('id', $user_id)->exists()) {
        return response()->json(['message' => 'User not found'], 404);
    }

    $userId1 = $user->id;
    $userId2 = $user_id;

    // Delete all messages between user1 and user2
    Message::where(function ($q) use ($userId1, $userId2) {
        $q->where('from_id', $userId1)
          ->where('to_id', $userId2);
    })->orWhere(function ($q) use ($userId1, $userId2) {
        $q->where('from_id', $userId2)
          ->where('to_id', $userId1);
    })->delete();



      // Log the chat deletion
      $systemLog = new SystemLog();
      $systemLog->user_id = $user->id;
      $systemLog->description = ' چت پاک شد';
      $systemLog->type = 'delete chat';
      $systemLog->save();

    return response()->json([
        'status' => 'success',
        'message' => 'تمامی پیام ها با موفقیت پاک شد.'
    ]);
}


}
