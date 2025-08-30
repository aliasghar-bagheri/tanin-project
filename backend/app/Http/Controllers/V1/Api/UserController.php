<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class UserController extends Controller
{

    // public function store(Request $request)
    // {
    //     // return(Auth::user());
    //     if (admin_permission() == true) {
    //         $validate = Validator::make($request->all(), [
    //             'name' => 'required|string|min:3',
    //             'email' => 'required|email|unique:users',
    //             'password' => 'required|min:5',
    //             'roles' => 'required',
    //             'phone' => 'required|unique:users|digits:11',
    //             'start_date' => 'required',
    //             'working_hour' => 'required',
    //             'job' => 'required',
    //             'gender' => 'required|string|min:3',
    //             'birthday' => 'required|string|min:3',
    //             'profile' => 'nullable',
    //         ]);
    //         if ($validate->fails()) {
    //             return response()->json([
    //                 'status' => 401,
    //                 'message' => $validate->errors(),
    //             ], 401);
    //         }
    //         $user_id = DB::table('users')->insertGetId([
    //             'name' => $request->name,
    //             'email' => $request->email,
    //             'phone' => $request->phone,
    //             'start_date' => $request->start_date,
    //             'working_hour' => $request->working_hour,
    //             'password' => Hash::make($request->password),
    //             'roles' => $request->roles,
    //             'gender' => $request->gender,
    //             'job' => $request->job,
    //             'birthday' => $request->birthday,
    //         ]);
    //         if ($request->profile) {
    //             $path = "/images/users/profile/$user_id";
    //             $file = $request->profile;
    //             $name = $file->getClientOriginalName();
    //             Storage::putFileAs($path, $file, $name);
    //             DB::table('users')->whereId($user_id)->update([
    //                 'profile' => "/images/users/profile/$user_id/$name",
    //             ]);
    //         }

    //         return response()->json([
    //             'status' => 201,
    //             'message' => "کاربر $request->name با موفقیت ایجاد شد."
    //         ], 201);
    //     } else {
    //         return response()->json([
    //             "status" => 403,
    //             "message" => "شما به بخش حسابداری دسترسی ندارید.",
    //         ], 403);
    //     }
    // }

    // public function profile(Request $request)
    // {
    //     $data = Auth::user();
    //     if ($data->profile != null) {
    //         $data->profile = env('APP_URL') . "$data->profile";
    //     }

    //     $created_at = 'asc';
    //     if ($request->created_at)
    //         $created_at = $request->created_at;
    //     $user_inquiry = DB::table('permission_inquiry')
    //         ->join('inquiry', 'permission_inquiry.inquiry_id', 'inquiry.id')
    //         ->join('companies', 'inquiry.company_id', 'companies.id')
    //         ->where('permission_inquiry.user_id', $data->id)
    //         ->select([
    //             'companies.name as company_name',
    //             'inquiry.number',
    //             'inquiry.status',
    //             'inquiry.created_at',
    //             'inquiry.expire_date_time',
    //         ]);

    //     if ($request->has('search')) {
    //         $user_inquiry = $user_inquiry->where(function ($query) use ($request) {
    //             $query->where('inquiry.number', "LIKE", "%{$request->search}%")
    //                 ->orWhere('companies.name', "LIKE", "%{$request->search}%");
    //         });
    //     }
    //     if ($request->has('status')) {
    //         $user_inquiry = $user_inquiry->where(function ($query) use ($request) {
    //             $query->where('inquiry.status', "LIKE", "%{$request->status}%");
    //         });
    //     }
    //     if ($request->has('created_at')) {
    //         $user_inquiry = $user_inquiry->orderBy('inquiry.created_at', $created_at);
    //     }


    //     $perPage = $request->query('per_page', 10);
    //     $page = $request->query('page', 1);

    //     $offset = ($page - 1) * $perPage;
    //     $total = $user_inquiry->count();
    //     $user_inquiry = $user_inquiry->skip($offset)->take($perPage)->get();
    //     return response()->json([
    //         'status' => 200,
    //         'data' => $data,
    //         'user_inquiry' => $user_inquiry,
    //         "search_data" => $request->search,
    //         'pagination' => [
    //             'current_page' => (int)$page,
    //             'per_page' => $perPage,
    //             'total' => $total,
    //             'total_page' => ceil($total / $perPage)
    //         ]
    //     ], 200);
    // }

    // public function user_inquiry(Request $request, $user_id)
    // {
    //     $validate = Validator::make(['user_id' => $user_id], [
    //         'user_id' => 'required|exists:users,id',
    //     ]);
    //     if ($validate->fails()) {
    //         return response()->json([
    //             'status' => 401,
    //             'message' => $validate->errors(),
    //         ], 401);
    //     }
    //     $data = Auth::user();
    //     if ($data->profile != null) {
    //         $data->profile = env('APP_URL') . "$data->profile";
    //     }

    //     $created_at = 'asc';
    //     if ($request->created_at)
    //         $created_at = $request->created_at;
    //     $user_inquiry = DB::table('users')
    //         ->join('permission_inquiry', 'users.id', 'permission_inquiry.user_i')
    //         ->join('inquiry', 'permission_inquiry.inquiry_id', 'inquiry.id')
    //         ->join('companies', 'inquiry.company_id', 'companies.id')
    //         ->where('users.id', $user_id)
    //         ->select([
    //             'users.name',
    //             'users.working_hour',
    //             'users.start_date',
    //             'users.profile',
    //             'companies.name as company_name',
    //             'inquiry.number',
    //             'inquiry.status',
    //             'inquiry.created_at',
    //             'inquiry.expire_date_time',
    //         ]);

    //     if ($request->has('search')) {
    //         $user_inquiry = $user_inquiry->where(function ($query) use ($request) {
    //             $query->where('inquiry.number', "LIKE", "%{$request->search}%")
    //                 ->orWhere('companies.name', "LIKE", "%{$request->search}%");
    //         });
    //     }
    //     if ($request->has('status')) {
    //         $user_inquiry = $user_inquiry->where(function ($query) use ($request) {
    //             $query->where('inquiry.status', "LIKE", "%{$request->status}%");
    //         });
    //     }
    //     if ($request->has('created_at')) {
    //         $user_inquiry = $user_inquiry->orderBy('inquiry.created_at', $created_at);
    //     }


    //     $perPage = $request->query('per_page', 10);
    //     $page = $request->query('page', 1);

    //     $offset = ($page - 1) * $perPage;
    //     $total = $user_inquiry->count();
    //     $user_inquiry = $user_inquiry->skip($offset)->take($perPage)->get();
    //     return response()->json([
    //         'status' => 200,
    //         'data' => $data,
    //         'user_inquiry' => $user_inquiry,
    //         "search_data" => $request->search,
    //         'pagination' => [
    //             'current_page' => (int)$page,
    //             'per_page' => $perPage,
    //             'total' => $total,
    //             'total_page' => ceil($total / $perPage)
    //         ]
    //     ], 200);
    // }
}
