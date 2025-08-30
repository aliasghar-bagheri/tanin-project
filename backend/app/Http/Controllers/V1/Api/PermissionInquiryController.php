<?php

namespace App\Http\Controllers\v1\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use SendNotification;
use SystemLog;

class PermissionInquiryController extends Controller
{
    protected $send_notification;
    protected $system_log;
    public function __construct(SendNotification $send_notification, SystemLog $system_log)
    {
        $this->system_log = $system_log;
        $this->send_notification = $send_notification;
    }
    public function add_permission(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'inquiry_id' => "required|exists:inquiry,id",
            'users' => "array|required",
            'users.*.user_id' => "required|exists:users,id",
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                "message" => $validate->errors(),
            ], 401);
        }

        // delete permission inquiry by inquiry_id
        DB::table('permission_inquiry')->where('inquiry_id', $request->inquiry_id)->delete();
        $inquiry_user_permission = [];
        foreach ($request->users as $item) {
            DB::table('permission_inquiry')->insert([
                "inquiry_id" => $request->inquiry_id,
                "user_id" => $item['user_id'],
            ]);
            $user_name = optional(DB::table('users')->whereId($item['user_id'])->first(['name']))->name ?? 'نامشخص';
            $inquiry_user_permission[] = $user_name;
            $inquiry_id = $request->inquiry_id;
            $user_id = $item['user_id'];
            $number = DB::table('inquiry')->whereId($inquiry_id)->first('number')->number;
            $inquiry_number = $number ?? "نامشخص";
            $description = "شما به استعلام با شماره $inquiry_number اضافه شدید.";
            $type = "send_permission";
            $this->send_notification->send_notification($inquiry_id, $user_id, $type, $description, $inquiry_number);
        }
        update_rejected_date_inquery($request->inquiry_id);
        $user_names = implode(' و ', $inquiry_user_permission);

        // MARK:-> save Log System
        $inquiry = DB::table('inquiry')->whereId($inquiry_id)->first(['number']);
        $inquiry_number = $inquiry ? $inquiry->number : 'نامشخص';
        $creator_name = Auth::user()->name;
        $type = "ایجاد سطح دسترسی برای استعلام $inquiry_number";
        $description = "کاربران $user_names به استعلام $inquiry_number توسط $creator_name اضافه شدند.";
        $this->system_log->system_log($type, $description);
        // MARK:-> end save Log System

        return response()->json([
            "status" => 201,
            "message" => "دسترسی با موفقیت ایجاد شد."
        ], 201);
    }


    public function update(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'id' => "required|exists:permission_inquiry,id",
            'inquiry_id' => "required|exists:inquiry,id",
            'user_id' => "required|exists:users,id",
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                "message" => $validate->errors(),
            ], 401);
        }
        DB::table('permission_inquiry')->whereId($request->id)->update([
            "inquiry_id" => $request->inquiry_id,
            "user_id" => $request->user_id,
        ]);

        $user_name = optional(DB::table('users')->whereId($request->user_id)->first(['name']))->name;
        update_rejected_date_inquery($request->inquiry_id);

        // MARK:-> save Log System
        $inquiry = DB::table('inquiry')->whereId($request->inquiry_id)->first(['number']);
        $inquiry_number = $inquiry ? $inquiry->number : 'نامشخص';
        $creator_name = Auth::user()->name;
        $type = "ایجاد سطح دسترسی برای استعلام $inquiry_number";
        $description = "کاربر $user_name به استعلام $inquiry_number توسط $creator_name اضافه گردید.";
        $this->system_log->system_log($type, $description, $inquiry_number);
        // MARK:-> end save Log System
        return response()->json([
            "status" => 201,
            "message" => "دسترسی با موفقیت بروزرسانی گردید."
        ], 201);
    }

    public function delete(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'inquiry_id' => "required|exists:inquiry,id",
            'user_id' => "required|exists:users,id",
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                "message" => $validate->errors(),
            ], 401);
        }
        $check_status = DB::table('permission_inquiry')->where('inquiry_id', $request->inquiry_id)->where('user_id', $request->user_id)->delete();
        if ($check_status == true) {
            $user_name = optional(DB::table('users')->whereId($request->user_id)->first(['name']))->name;
            // MARK:-> save Log System
            $inquiry = DB::table('inquiry')->whereId($request->inquiry_id)->first(['number']);
            $inquiry_number = $inquiry ? $inquiry->number : 'نامشخص';
            $creator_name = Auth::user()->name;
            $type = "حذف سطح دسترسی برای استعلام $inquiry_number";
            $description = "کاربر $user_name به استعلام $inquiry_number توسط $creator_name حذف گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);
            // MARK:-> end save Log System
            return response()->json([
                "status" => 200,
                "message" => "دسترسی کاربر مورد نظر با موفقیت حذف شد."
            ], 200);

            update_rejected_date_inquery($request->inquiry_id);
        } elseif ($check_status == false) {
            return response()->json([
                "status" => 500,
                "message" => "حذف دسترسی با شکست مواجه شد."
            ], 500);
        }
    }
}
