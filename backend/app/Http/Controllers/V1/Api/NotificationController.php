<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use SystemLog;

class NotificationController extends Controller
{
    protected $system_log;
    public function __construct(SystemLog $system_log)
    {
        $this->system_log = $system_log;
    }

    public function check_notification()
    {
        $user_id = Auth::user()->id;
        $my_notification = DB::table('notifications')->where('user_id', $user_id)->orderBy('id', 'desc')->get();
        return response()->json([
            'status' => 200,
            'my_notification' => $my_notification,
        ], 200);
    }


    public function seen(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'notification_id' => "required|exists:notifications,id",
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                "message" => $validate->errors(),
            ], 401);
        }

        $notif_data = DB::table('notifications')->whereId($request->notification_id)->first();

        if ($notif_data->seen == 0) {
            DB::table('notifications')->whereId($request->notification_id)->update([
                'seen' => 1,
            ]);

            // MARK:-> save Log System
            $notif_data = DB::table('notifications')->whereId($request->notification_id)->first();
            $creator_name = DB::table('users')->whereId($notif_data->user_id)->first('name')->name;
            $inquiry_number = DB::table('inquiry')->whereId($notif_data->inquiry_id)->first();
            if ($inquiry_number != null) {
                $inquiry_number->number = $inquiry_number->number ?? 'نامشخص';
                $type = "خواندن نوتیفیکیشن استعلام با شماره $inquiry_number->number";
                $inquiry_number = $inquiry_number->number;
                $description = "نوتیفیکیشن ارسال شده برای $creator_name با شماره استعلام $inquiry_number خوانده شد.";
                $this->system_log->system_log($type, $description, $inquiry_number);
            }elseif($notif_data->type == "new_message"){
                $who_send = DB::table('users')->whereId($notif_data->to_user_id)->first('name')->name;
                $type = "پیام خوانده شد.";
                $description = "کاربر $creator_name پیام ارسال شده از سمت $who_send را خواند.";
                $this->system_log->system_log($type, $description);
            }
            // MARK:-> end save Log System

            return response()->json([
                'status' => 200,
                'data' => $notif_data,
            ], 200);
        } else {
            return response()->json([
                'status' => 401,
                'message' => "نوتیف خوانده شده",
            ], 401);
        }
    }
}



// use App\Models\PermissionInquiry;
// use Illuminate\Container\Attributes\DB;

// $check_permission_inquiry = PermissionInquiry::where('user_id',Auth::user()->id)->where('inquiry_id',$request->inquiry_id)->existes();
// dd($check_permission_inquiry);