<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Requests\UpdateUserRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use SystemLog;

class UserController extends Controller
{
    protected $system_log;
    public function __construct(SystemLog $system_log)
    {
        $this->system_log = $system_log;
    }
    /**
     * Display a listing of users.
     */
    public function index(Request $request): JsonResponse
    {
        // Get the 'per_page' query parameter or default to 10 if not provided
        $perPage = $request->query('per_page', 10);

        // Get the requested page number
        $page = $request->query('page', 1);

        // Start a query on the User model
        $query = User::query();

        // Get the 'search' query parameter
        $search = $request->query('search', '');

        // Modify the query to filter by name if a search term is provided
        if (!empty($search)) {
            $query->where('name', 'LIKE', "%$search%");
        }

        // Get the 'role' query parameter for filtering
        $role = $request->query('role', '');
        if (!empty($role)) {
            $query->where('roles', $role);
        }

        // Sorting logic
        $sortBy = $request->query('sort_by', 'id'); // Default sorting by 'id'
        $sortOrder = $request->query('sort_order', 'desc'); // Default order 'desc'

        // Apply sorting
        $query->orderBy($sortBy, $sortOrder);

        // Get total count for pagination info
        $total = $query->count();

        // Calculate total number of pages
        $totalPages = ceil($total / $perPage);

        // Calculate the offset based on the requested page
        $offset = ($page - 1) * $perPage;

        // Get the data for the requested page only
        $users = $query->with('groups')
            ->skip($offset)
            ->take($perPage)
            ->get();
        foreach ($users as  $result) {
            if ($result->profile != null) {
                $result->profile = env("APP_URL") . "$result->profile";
            }
        }

        return response()->json([
            'status' => 'success',
            'message' => 'لیست کاربران',
            'data' => $users,
            'pagination' => [
                'current_page' => (int)$page,
                'per_page' => $perPage,
                'total' => $total,
                'total_pages' => $totalPages,
                'has_next_page' => $page < $totalPages,
                'has_previous_page' => $page > 1,
                'next_page' => $page < $totalPages ? $page + 1 : null,
                'previous_page' => $page > 1 ? $page - 1 : null
            ]
        ]);
    }


    public function show(User $user): JsonResponse
    {
        $user->load(['groups']);
        $user->profile = $user->profile ? env("APP_URL") . $user->profile : null;
        return response()->json([
            'status' => 'success',
            'data' => $user
        ]);
    }


    /**
     * Update the specified user.
     */
    public function update_user(UpdateUserRequest $request, User $user): JsonResponse
    {
        if (admin_permission() == true) {

            // Get validated data
            $validated = $request->validated();
            // Check if password is being updated and hash it
            if ($validated['password'] == '') {
                $validated['password'] = $user->password;
            } elseif (isset($validated['password'])) {
                $validated['password'] = Hash::make($validated['password']);
            }

            // Handle profile image upload if provided
            if (is_file($request->profile)) {
                if ($request->hasFile('profile')) {
                    $path = "/images/users/profile/{$user->id}";
                    $file = $request->file('profile');
                    $name = $file->getClientOriginalName();

                    // Delete old profile image if exists
                    if ($user->profile && Storage::exists($user->profile)) {
                        Storage::delete($user->profile);
                    }

                    // Store new profile image
                    Storage::putFileAs($path, $file, $name);
                    $validated['profile'] = "$path/$name";
                }
            } else {
                $validated['profile'] = $user->profile;
            }

            // Update user with validated data
            $user->update($validated);

            // Load relationships
            $user->load(['groups']);

            $user->profile = $user->profile ? env("APP_URL") . $user->profile : null;


            // MARK:-> save Log System
            $creator_name = Auth::user()->name;
            $type = "بروزرسانی اطلاعات $user->name";
            $description = "اطلاعات $user->name توسط $creator_name بروزرسانی گردید.";
            $this->system_log->system_log($type, $description);
            // MARK:-> end save Log System
            return response()->json([
                'status' => 'success',
                'message' => 'اطلاعات کاربر با موفقیت بروزرسانی شد',
                'data' => $user
            ]);
        } else {
            return response()->json([
                'status' => 403,
                'message' => 'شما به این بخش دسترسی ندارید',
            ], 403);
        }
    }

    /**
     * Remove the specified user.
     */
    public function destroy(User $user): JsonResponse
    {
        // MARK:-> save Log System
        $creator_name = Auth::user()->name;
        $type = "حذف کاربر $user->name";
        $description = "اطلاعات $user->name توسط $creator_name بروزرسانی گردید.";
        $this->system_log->system_log($type, $description);
        // MARK:-> end save Log System

        $user->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'کاربر با موفقیت حذف شد'
        ]);
    }

    public function store(Request $request)
    {
        // return(Auth::user());
        if (admin_permission() == true) {
            $validate = Validator::make($request->all(), [
                'name' => 'required|string|min:3',
                'email' => 'required|email|unique:users',
                'password' => 'required|min:5',
                'roles' => 'required|in:general_manager,business_manager,accounting_manager,inquiry_expert,accounting_expert,business_expert',
                'phone' => 'required|unique:users|digits:11',
                // 'start_date' => 'required',
                'working_hour' => 'required|string',
                'job' => 'required',
                'gender' => 'required|string|min:3',
                'birthday' => 'required|string|min:3',
                'profile' => 'nullable',
            ]);
            if ($validate->fails()) {
                return response()->json([
                    'status' => 401,
                    'message' => $validate->errors(),
                ], 401);
            }
            $user_id = DB::table('users')->insertGetId([
                'name' => $request->name,
                'email' => $request->email,
                'phone' => $request->phone,
                // 'start_date' => $request->start_date,
                'working_hour' => $request->working_hour,
                'password' => Hash::make($request->password),
                'roles' => $request->roles,
                'gender' => $request->gender,
                'job' => $request->job,
                'birthday' => $request->birthday,
            ]);
            if ($request->profile) {
                $path = "/images/users/profile/$user_id";
                $file = $request->profile;
                $name = $file->getClientOriginalName();
                Storage::putFileAs($path, $file, $name);
                DB::table('users')->whereId($user_id)->update([
                    'profile' => "/images/users/profile/$user_id/$name",
                ]);
            }


            // MARK:-> save Log System
            $creator_name = Auth::user()->name;
            $type = "ثبت کاربر $request->name";
            $description = "کاربر $request->name توسط $creator_name ثبت گردید.";
            $this->system_log->system_log($type, $description);
            // MARK:-> end save Log System
            
            return response()->json([
                'status' => 201,
                'message' => "کاربر $request->name با موفقیت ایجاد شد."
            ], 201);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به این بخش دسترسی ندارید.",
            ], 403);
        }
    }

    public function profile(Request $request)
    {
        $data = Auth::user();
        if ($data->profile != null) {
            $data->profile = env('APP_URL') . "$data->profile";
        }

        $created_at = 'asc';
        if ($request->created_at)
            $created_at = $request->created_at;
        $user_inquiry = DB::table('permission_inquiry')
            ->join('inquiry', 'permission_inquiry.inquiry_id', 'inquiry.id')
            ->join('companies', 'inquiry.company_id', 'companies.id')
            ->where('permission_inquiry.user_id', $data->id)
            ->select([
                'companies.name as company_name',
                'inquiry.id',
                'inquiry.number',
                'inquiry.status',
                'inquiry.created_at',
                'inquiry.expire_date_time',
            ]);

        if ($request->has('search')) {
            $user_inquiry = $user_inquiry->where(function ($query) use ($request) {
                $query->where('inquiry.number', "LIKE", "%{$request->search}%")
                    ->orWhere('companies.name', "LIKE", "%{$request->search}%");
            });
        }
        if ($request->has('status')) {
            $user_inquiry = $user_inquiry->where(function ($query) use ($request) {
                $query->where('inquiry.status', "LIKE", "%{$request->status}%");
            });
        }
        if ($request->has('created_at')) {
            $user_inquiry = $user_inquiry->orderBy('inquiry.created_at', $created_at);
        }


        $perPage = $request->query('per_page', 10);
        $page = $request->query('page', 1);

        $offset = ($page - 1) * $perPage;
        $total = $user_inquiry->count();
        $user_inquiry = $user_inquiry->skip($offset)->take($perPage)->get();
        return response()->json([
            'status' => 200,
            'data' => $data,
            'user_inquiry' => $user_inquiry,
            "search_data" => $request->search,
            'pagination' => [
                'current_page' => (int)$page,
                'per_page' => $perPage,
                'total' => $total,
                'total_page' => ceil($total / $perPage)
            ]
        ], 200);
    }

    public function user_inquiry(Request $request, $user_id)
    {
        $validate = Validator::make(['user_id' => $user_id], [
            'user_id' => 'required|exists:users,id',
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }

        $created_at = 'asc';
        if ($request->created_at)
            $created_at = $request->created_at;
        $user_inquiry = DB::table('users')
            ->join('permission_inquiry', 'users.id', 'permission_inquiry.user_id')
            ->join('inquiry', 'permission_inquiry.inquiry_id', 'inquiry.id')
            ->join('companies', 'inquiry.company_id', 'companies.id')
            ->where('users.id', $user_id)
            ->select([
                'companies.name as company_name',
                'inquiry.id',
                'inquiry.number',
                'inquiry.status',
                'inquiry.created_at',
                'inquiry.expire_date_time',
            ]);

        if ($request->has('search')) {
            $user_inquiry = $user_inquiry->where(function ($query) use ($request) {
                $query->where('inquiry.number', "LIKE", "%{$request->search}%")
                    ->orWhere('companies.name', "LIKE", "%{$request->search}%");
            });
        }
        if ($request->has('status')) {
            $user_inquiry = $user_inquiry->where(function ($query) use ($request) {
                $query->where('inquiry.status', "LIKE", "%{$request->status}%");
            });
        }
        if ($request->has('created_at')) {
            $user_inquiry = $user_inquiry->orderBy('inquiry.created_at', $created_at);
        }


        $perPage = $request->query('per_page', 10);
        $page = $request->query('page', 1);

        $offset = ($page - 1) * $perPage;
        $total = $user_inquiry->count();
        $user_inquiry = $user_inquiry->skip($offset)->take($perPage)->get();
        return response()->json([
            'status' => 200,
            'user_inquiry' => $user_inquiry,
            'user_inquiry' => $user_inquiry,
            "search_data" => $request->search,
            'pagination' => [
                'current_page' => (int)$page,
                'per_page' => $perPage,
                'total' => $total,
                'total_page' => ceil($total / $perPage)
            ]
        ], 200);
    }

    public function update_my_info(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'name' => 'nullable|string|min:3',
            'email' => 'nullable|email',
            'password' => 'nullable|min:5',
            'phone' => 'nullable|digits:11',
            'job' => 'nullable',
            'gender' => 'nullable|string|min:3',
            'birthday' => 'nullable|string|min:3',
            'profile' => 'nullable',
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }
        $user_id = Auth::user()->id;
        DB::table('users')->whereId($user_id)->update([
            'name' => $request->name ?? Auth::user()->name,
            'email' => $request->email ?? Auth::user()->email,
            'phone' => $request->phone ?? Auth::user()->phone,
            'password' => $request->password ? Hash::make($request->password) : Auth::user()->password,
            'gender' => $request->gender ?? Auth::user()->gender,
            'job' => $request->job ?? Auth::user()->job,
            'birthday' => $request->birthday ?? Auth::user()->birthday,
        ]);
        if ($request->profile) {
            if (is_file($request->profile)) {
                $path = "/images/users/profile/$user_id";
                $file = $request->profile;
                $name = $file->getClientOriginalName();
                Storage::putFileAs($path, $file, $name);
                DB::table('users')->whereId($user_id)->update([
                    'profile' => "/images/users/profile/$user_id/$name",
                ]);
            }
        }

        $data = DB::table('users')->whereId($user_id)->first();
        $data->profile = env('APP_URL') . "$data->profile";


        // MARK:-> save Log System
        $creator_name = Auth::user()->name;
        $type = "برورسانی کاربر $creator_name";
        $description = "اطلاعات $creator_name توسط $creator_name بروزرسانی گردید.";
        $this->system_log->system_log($type, $description);
        // MARK:-> end save Log System

        return response()->json([
            'status' => 201,
            'message' => "اطلاعت شما با موفقیت بروزرسانی گردید.",
            'data' => $data,
        ], 201);
    }
}
