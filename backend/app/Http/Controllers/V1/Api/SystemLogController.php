<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SystemLogController extends Controller
{
    public function index(Request $request)
    {
        if (admin_permission() == true) {
            // search_date
            $of_date = $request->of_date;
            $to_date = $request->to_date;

            $data = DB::table('system_logs')->orderByDesc("created_at");
            if ($request->user_name) {
                $data = $data->where('user_name', "LIKE", "%$request->user_name%");
            }

            if ($request->inquiry_number) {
                $data = $data->where('inquiry_number', "LIKE", "%$request->inquiry_number%");
            }

            if ($request->description) {
                $data = $data->where('type', "LIKE", "%$request->description%");
                $data = $data->orWhere('description', "LIKE", "%$request->description%");
            }

            if ($request->of_date && $request->to_date) {
                $data = $data->whereBetween('created_at', [$of_date, $to_date]);
            }

            $perPage = $request->query('per_page', 150);
            $page = $request->query('page', 1);

            $offset = ($page - 1) * $perPage;
            $total = $data->count();
            $data = $data->skip($offset)->take($perPage)->orderByDesc('created_at')->get();


            return response()->json([
                'status' => 200,
                'data' => $data,
                'pagination' => [
                    'current_page' => (int)$page,
                    'per_page' => $perPage,
                    'total' => $total,
                    'total_page' => ceil($total / $perPage)
                ]
            ], 200);
        } else {
            return response()->json([
                'status' => 403,
                "message" => "شما به این بخش دسترسی ندارید."
            ], 403);
        }
    }

    public function inquiry_history($inquiry_number, Request $request)
    {
        if (admin_permission() == true) {
            // search_date
            $inquiry_number = $request->inquiry_number;
            $of_date = $request->of_date;
            $to_date = $request->to_date;
            $data = DB::table('system_logs')->where('inquiry_number', $inquiry_number)->orderByDesc("created_at");

            if ($request->user_name) {
                $data = $data->where('user_name', "LIKE", "%$request->user_name%");
            }

            if ($request->inquiry_number) {
                $data = $data->where('inquiry_number', "LIKE", "%$request->inquiry_number%");
            }

            if ($request->description) {
                $data = $data->where('type', "LIKE", "%$request->description%");
                $data = $data->orWhere('description', "LIKE", "%$request->description%");
            }

            if ($request->of_date && $request->to_date) {
                $data = $data->whereBetween('created_at', [$of_date, $to_date]);
            }


            $perPage = $request->query('per_page', 150);
            $page = $request->query('page', 1);

            $offset = ($page - 1) * $perPage;
            $total = $data->count();
            $data = $data->skip($offset)->take($perPage)->orderByDesc('created_at')->get();

            return response()->json([
                'status' => 200,
                'data' => $data,
                'pagination' => [
                    'current_page' => (int)$page,
                    'per_page' => $perPage,
                    'total' => $total,
                    'total_page' => ceil($total / $perPage)
                ]
            ], 200);
        } else {
            return response()->json([
                'status' => 403,
                "message" => "شما به این بخش دسترسی ندارید."
            ], 403);
        }
    }
}
