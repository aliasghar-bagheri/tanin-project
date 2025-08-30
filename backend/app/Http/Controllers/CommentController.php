<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\CommentRequest;
use App\Models\Comment;
use App\Http\Requests\UpdateCommentRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use SendNotificationComment;
use SystemLog;

class CommentController extends Controller
{
    protected $send_notification_comment;
    protected $system_log;
    public function __construct(SendNotificationComment $send_notification_comment, SystemLog $system_log)
    {
        $this->system_log = $system_log;
        $this->send_notification_comment = $send_notification_comment;
    }


    // use thsi code to stor comments

    /* 
        $inquiry_id = $request->inquiry_id;
        $user_id = $item['user_id'];
        $inquiry_number = DB::table('inquiry')->whereId($inquiry_id)->first('number')->number;
        $description = "شما به استعلام با شماره $inquiry_number اضافه شدید.";
        $this->send_notification->send_notification($inquiry_id,$user_id,$description);  
    */

    public function index(): JsonResponse
    {
        $comments = Comment::with(['user', 'answer'])->latest()->get();
        return response()->json([
            'status' => true,
            'data' => $comments
        ]);
    }
    public function store(CommentRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $forwardUsers = $validated['forward_user'];
        unset($validated['forward_user']);
        
        $validated['user_id'] = Auth::user()->id;

        $comment = Comment::create($validated);
        $comment->forwardUsers()->attach($forwardUsers);
        
        return response()->json([
            'status' => true,
            'message' => 'نظر جدید ایجاد شد',
            'data' => $comment->load('forwardUsers')
        ], 201);
    }

    public function show(Comment $comment): JsonResponse
    {
        return response()->json([
            'status' => true,
            'data' => $comment->load(['user', 'answer'])
        ]);
    }

    public function update(UpdateCommentRequest $request, Comment $comment): JsonResponse
    {
        $comment->update($request->validated());


        $inquiry_id = $request->inquiry_id;
        //  $user_id = Auth::user()->id;
        $user_id = $request->forward_user;
        $inquiry_number = DB::table('inquiry')->whereId($inquiry_id)->first('number')->number;
        $description = "یک کامنت برای شما در استعلام باشماره $inquiry_number ارسال گردید.";
        $this->send_notification_comment->send_notification_comment($inquiry_id, $user_id, $description);


        // MARK:-> save Log System
        $creator_name = Auth::user()->name;
        $type = "بروزرسانی کامنت برای استعلام $inquiry_number";
        $description = "کامنت برای استعلام $inquiry_number توسط $creator_name بروزرسانی گردید.";
        $this->system_log->system_log($type, $description, $inquiry_number);
        // MARK:-> end save Log System

        return response()->json([
            'status' => true,
            'message' => 'نظر با موفقیت به روز شد',
            'data' => $comment
        ]);
    }

    public function destroy(Comment $comment): JsonResponse
    {
        $comment->delete();
        return response()->json([
            'status' => true,
            'message' => 'نظر با موفقیت حذف شد'
        ]);
    }
}
