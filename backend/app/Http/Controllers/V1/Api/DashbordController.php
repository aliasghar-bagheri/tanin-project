<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use Carbon\Carbon;
use DateTime;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class DashbordController extends Controller
{

    public function dashbord()
    {
        $data = DB::table('users')
            ->leftJoin('permission_inquiry', 'users.id', 'permission_inquiry.user_id')
            ->select([
                'users.id',
                'users.name',
                'users.working_hour',
                DB::raw('(SELECT COUNT(*) FROM permission_inquiry WHERE permission_inquiry.user_id = users.id) as count_inquer'),
            ])->groupBy('users.id')
            ->get();
        foreach ($data as $item) {
            $item->working_hour = (new DateTime($item->working_hour))->format('H:i');
        }

        return response()->json([
            'status' => 200,
            'data' => $data,
        ], 200);
    }
    public function hour_working($user_id)
    {
        $validate = Validator::make(['user_id' => $user_id], [
            'user_id' => 'required|exists:users,id',
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                "message" => $validate->errors(),
            ], 401);
        }

        $data = DB::table('system_logs')
            ->join('users', 'system_logs.user_id', '=', 'users.id')
            ->where('users.id', $user_id)
            ->whereDate('system_logs.created_at', '>=', now()->subDays(2000)) // مثلا ۳۰ روز اخیر رو بگیره
            ->selectRaw("
        DATE(system_logs.created_at) as date,
        MIN(CASE WHEN system_logs.type = 'ورود به سیستم' THEN system_logs.created_at END) as login_time,
        MAX(CASE WHEN system_logs.type = 'خروج از سیستم' THEN system_logs.created_at END) as logout_time,
        TIMEDIFF(
            MAX(CASE WHEN system_logs.type = 'خروج از سیستم' THEN system_logs.created_at END),
            MIN(CASE WHEN system_logs.type = 'ورود به سیستم' THEN system_logs.created_at END)
        ) as duration
        ")
            ->groupBy('date')
            ->get();

        return response()->json([
            'status' => 200,
            "data" => $data,
        ], 200);
    }
}
