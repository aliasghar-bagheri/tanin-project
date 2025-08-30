<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\InquiryBrands;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Morilog\Jalali\Jalalian;
use App\Models\ProformaInvoice;
use PhpParser\Node\Stmt\Return_;
use SendNotification;
use SystemLog;

class InqueryController extends Controller
{
    protected $send_notification;

    protected $system_log;

    public function __construct(SendNotification $send_notification, SystemLog $system_log)
    {
        $this->system_log = $system_log;

        $this->send_notification = $send_notification;
    }
    public function index(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'created_at' => 'nullable|in:asc,desc'
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ]);
        }
        // search inquiries sort by created_at
        $created_at = 'desc';
        if ($request->created_at)
            $created_at = $request->created_at;
        // $created_at = 'desc';
        $users_system = null;
        $user = Auth::user();
        $inquiries = null;

        if ($user->roles == "general_manager" || $user->roles == "business_manager" || $user->roles == "accounting_manager" || $user->roles == "inquiry_expert") {
            $users_system = DB::table('users')
                ->leftJoin('units', 'users.unit_id', 'units.id')
                ->select([
                    'users.id as user_id',
                    'users.name as user_name',
                    'users.roles as user_roles',
                    'users.profile as user_profile',
                    'units.name as unit_name',
                ])->get();

            foreach ($users_system as $item_users_system) {
                if ($item_users_system->user_profile) {
                    $item_users_system->user_profile = env('APP_URL') . "$item_users_system->user_profile";
                }
            }


            $inquiries = DB::table('inquiry')
                ->join('companies', 'inquiry.company_id', 'companies.id')
                ->select([
                    'inquiry.id',
                    'inquiry.number',
                    'inquiry.description',
                    'inquiry.expire_date_time',
                    'inquiry.status',
                    'inquiry.created_at',
                    'companies.name as company_name',
                ])->orderBy('inquiry.created_at', 'desc');
        } else {
            $inquiries = DB::table('permission_inquiry')
                ->join('inquiry', 'permission_inquiry.inquiry_id', 'inquiry.id')
                ->join('companies', 'inquiry.company_id', 'companies.id')
                ->where('permission_inquiry.user_id', $user->id)
                ->select([
                    'companies.name as company_name',
                    'inquiry.id',
                    'inquiry.number',
                    'inquiry.status',
                    'inquiry.created_at',
                    'inquiry.expire_date_time',
                ]);
        }

        if ($request->has('search')) {
            $inquiries = $inquiries->where(function ($query) use ($request) {
                $query->orWhere('inquiry.number', "LIKE", "%{$request->search}%")
                    ->orWhere('companies.name', "LIKE", "%{$request->search}%");
            });
        }
        if ($request->has('status')) {
            $inquiries = $inquiries->where(function ($query) use ($request) {
                $query->where('inquiry.status', "LIKE", "%{$request->status}%");
            });
        }
        if ($request->has('created_at')) {
            $inquiries = $inquiries->orderBy('inquiry.created_at', $created_at);
        }

        $perPage = $request->query('per_page', 10);
        $page = $request->query('page', 1);

        $offset = ($page - 1) * $perPage;
        $total = $inquiries->count();
        if ($request->has('commodity_search')) {
            $search_term = $request->commodity_search;

            $inquiries = $inquiries->whereExists(function ($query) use ($search_term) {
                $query->select(DB::raw(1))
                    ->from('commodity')
                    ->whereRaw('commodity.inquiry_id = inquiry.id')
                    ->where(function ($q) use ($search_term) {
                        $q->where('brand', 'LIKE', "%{$search_term}%")
                            ->orWhere('tecnical_code', 'LIKE', "%{$search_term}%")
                            ->orWhere('persian_name', 'LIKE', "%{$search_term}%")
                            ->orWhere('english_name', 'LIKE', "%{$search_term}%")
                            ->orWhere('description', 'LIKE', "%{$search_term}%");
                    });
            });
        }
        $inquiries = $inquiries->skip($offset)->take($perPage)->get();

        foreach ($inquiries as $inquiry_item) {
            $inquiry_item->inquiry_id = DB::table('inquiry_file')->where('inquiry_id', $inquiry_item->id)->get('path');
            foreach ($inquiry_item->inquiry_id as $path_commodity) {
                $path_commodity->path = env('APP_URL') . "$path_commodity->path";
            }

            $commodity_query = DB::table('commodity')->where('inquiry_id', $inquiry_item->id);

            if ($request->has('commodity_search')) {
                $commodity_query = $commodity_query->where(function ($query) use ($request) {
                    $query->where('brand', "LIKE", "%{$request->commodity_search}%")
                        ->orWhere('tecnical_code', "LIKE", "%{$request->commodity_search}%")
                        ->orWhere('persian_name', "LIKE", "%{$request->commodity_search}%")
                        ->orWhere('english_name', "LIKE", "%{$request->commodity_search}%")
                        ->orWhere('description', "LIKE", "%{$request->commodity_search}%");
                });
            }

            $inquiry_item->commodity = $commodity_query->get();
            // $inquiry_item->commodity = DB::table('commodity')->where('inquiry_id', $inquiry_item->id)->get();

            foreach ($inquiry_item->commodity as $file_item) {
                $file_item->answer_count = DB::table('answers')->where('commodity_id', $file_item->id)->count();

                $file_item->last_answer = DB::table('answers')
                    ->join('commodity', 'answers.commodity_id', 'commodity.id')
                    ->join('users', 'answers.user_id', 'users.id')
                    ->join('units', 'users.unit_id', 'units.id')
                    ->select(['units.name as unit_name'])
                    ->where('answers.commodity_id', $file_item->id)
                    ->orderByDesc('answers.created_at')->first();
                $file_item->file_commodity = DB::table('file_commodity')->where('commodity_id', $file_item->id)->get('path');
                foreach ($file_item->file_commodity as $path_commodity) {
                    $path_commodity->path = env('APP_URL') . "$path_commodity->path";
                }

                $file_item->accept_amount = DB::table('accounting')->where('commodity_id', $file_item->id)->first();
                if ($file_item->accept_amount) {
                    $file_item->accept_amount = $file_item->accept_amount->amount;
                } else {
                    $file_item->accept_amount = "ندارد";
                }
            }
        }
        return response()->json([
            "status" => 200,
            'users_system' => $users_system,
            "inquery" => $inquiries,
            "search_data" => $request->search,
            'pagination' => [
                'current_page' => (int)$page,
                'per_page' => $perPage,
                'total' => $total,
                'total_page' => ceil($total / $perPage)
            ]
        ], 200);
    }

    public function create()
    {
        $roles = Auth::user()->roles;
        if ($roles == "general_manager" || $roles == "business_manager" || $roles == "inquiry_expert" || $roles == "accounting_manager") {
            $companies = DB::table('companies')->where('type', 'مشتری')->get();
            return response()->json([
                "status" => 200,
                "data" => $companies,
            ], 200);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما نمیتوانید یک استعلام ثبت کنید.",
            ], 403);
        }
    }
    public function store(Request $request)
    {
        $roles = Auth::user()->roles;
        if ($roles == "general_manager" || $roles == "business_manager" || $roles == "inquiry_expert" || $roles == "accounting_manager") {
            $validate = Validator::make($request->all(), [
                "number" => "required|unique:inquiry",
                "company_id" => "required|exists:companies,id",
                "expire_date_time" => "required",
                "description" => "nullable",
                "category_id" => "required|exists:inquiry_categories,id",
                "inquiry_file" => "nullable|array",
                'brand_ids'   => 'required|array',
                'brand_ids.*' => 'required|integer|exists:brands,id',
                "commodity" => "required|array",
                "commodity.*.persian_name" => "required",
                "commodity.*.english_name" => "required",
                "commodity.*.brand" => "required",
                "commodity.*.tecnical_code" => "required|string",
                "commodity.*.count" => "required|numeric",
                "commodity.*.accept_technical" => "required|in:بله,خیر",
                "commodity.*.type" => "required|in:عدد,متر,ست,دستگاه,لیتر,کیلوگرم",
                "commodity.*.file_commodity" => "nullable|array",
                "commodity.*.technical_description" => "nullable",
                "commodity.*.description" => "nullable",
            ]);
            if ($validate->fails()) {
                return response()->json([
                    "status" => 401,
                    "message" => $validate->errors(),
                ], 401);
            }
            $validated = $validate->validated();

            // $number = $this->englishNumber($request->number);
            // $expire_date_time = $request->expire_date . "  " . $request->expire_time;
            $inquiry_id = DB::table('inquiry')->insertGetId([
                "number" => $request->number,
                'company_id' => $request->company_id,
                'category_id' => $validated['category_id'],
                'expire_date_time' => $request->expire_date_time,
                'description' => $request->description ?? null,
                'create_date' => Jalalian::now()->format('Y-m-d'),
            ]);
            $inquiryBrand = [];
            foreach ($validated['brand_ids'] as $brand_id) {
                InquiryBrands::create([
                    'inquiry_id' => $inquiry_id,
                    'brand_id' => $brand_id,
                ]);
                $inquiryBrand[] = $brand_id;
            }
            // check for upload inquiry attached
            if (isset($request->inquiry_file) && !empty($request->inquiry_file)) {
                if (is_array($request->inquiry_file)) {
                    foreach ($request->inquiry_file as $result) {
                        if (is_file($result)) {
                            $file = $result;
                            $name = $file->getClientOriginalName();
                            $path = "files/inquiry_file/$inquiry_id/";
                            Storage::putFileAs($path, $file, $name);
                            DB::table('inquiry_file')->insert([
                                "inquiry_id" => $inquiry_id,
                                'path' => "/files/inquiry_file/$inquiry_id/$name"
                            ]);
                        }
                    }
                }
            }

            foreach ($request->commodity as $item_commodity) {
                $commodity_id = DB::table('commodity')->insertGetId([
                    'inquiry_id' => $inquiry_id,
                    'persian_name' => $item_commodity['persian_name'],
                    'english_name' => $item_commodity['english_name'],
                    'brand' => $item_commodity['brand'],
                    'tecnical_code' => $item_commodity['tecnical_code'],
                    'type' => $item_commodity['type'],
                    'count' => $item_commodity['count'],
                    'accept_technical' => $item_commodity['accept_technical'],
                    'technical_description' => $item_commodity['technical_description'] ?? null,
                    'description' => $item_commodity['description'] ?? null,
                ]);
                // check for upload attached
                if (isset($item_commodity["file_commodity"]) && !empty($item_commodity["file_commodity"])) {
                    if (is_array($item_commodity["file_commodity"])) {
                        foreach ($item_commodity["file_commodity"] as $item_commodity_file) {
                            if (is_file($item_commodity_file)) {
                                $file = $item_commodity_file;
                                $name = $file->getClientOriginalName();
                                $path = "files/commodity_file/$inquiry_id/$commodity_id/";
                                Storage::putFileAs($path, $file, "$name");
                                DB::table('file_commodity')->insert([
                                    "commodity_id" => $commodity_id,
                                    'path' => "/files/commodity_file/$inquiry_id/$commodity_id/$name"
                                ]);
                            }
                        }
                    }
                }
            }
            // send notificatio to general managers

            $general_managers = DB::table("users")
                ->whereIn("roles", ["general_manager", "business_manager"])
                ->get();
            foreach ($general_managers as $general_manager) {
                $user_id = $general_manager->id;
                $description = "یک استعلام جدید با شماره استعلام $request->number ثبت گردید.";
                $extra_notes = "برای این استعلام با شماره $request->number لطفا کالاها را آپدیت کنید و به جواب های ثبت شده پاسخ دهید.";
                $type = "create_inquiry";
                $this->send_notification->send_notification($inquiry_id, $user_id, $type, $description, $extra_notes);
            }



            // MARK:-> save Log System
            $creator_name = Auth::user()->name;
            $company = DB::table('companies')->whereId($request->company_id)->first(['name']);
            $company_name = $company ? $company->name : 'نامشخص';
            $inquiry_number = $request->number ?? 'نامشخص';
            $type = "استعلام توسط کاربر ثبت شد";
            $description = "یک استعلام توسط $creator_name با شماره استعلامی $request->number برای شرکت $company_name ثبت گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);
            // MARK:-> end save Log System

            // create proforma invoice
            $code = rand(100000, 999999);
            $proforma_invoice = ProformaInvoice::create(['inquiry_id' => $inquiry_id, 'code' => $code]);

            return response()->json([
                "status" => 201,
                "message" => "استعلام $request->number با موفقیت ثبت گردید.",
                "new_inquery" => $inquiry_id,
                "inquiry_brand" => $inquiryBrand,

            ], 201);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما نمیتوانید یک استعلام ثبت کنید.",
            ], 403);
        }
    }

    public function edit($inquiry_id)
    {
        if (check_permission_inquiry($inquiry_id)) {

            $validate = Validator::make(['inquiry_id' => $inquiry_id], [
                'inquiry_id' => "required|exists:inquiry,id",
            ]);
            if ($validate->fails()) {
                return response()->json([
                    'status' => 401,
                    "message" => $validate->errors(),
                ], 401);
            }
            $inquery = DB::table('inquiry')->whereId($inquiry_id)->first();
            $inquery->file_inquiry = DB::table('inquiry_file')->where('inquiry_id', $inquiry_id)->pluck('path')->map(fn($path) => env('APP_URL') . $path)
                ->toArray();
            if ($inquery->status == "under_review") {
                $inquery->status = "در حال بررسی";
            } elseif ($inquery->status == "rejected") {
                $inquery->status = "رد شده";
            } elseif ($inquery->status == "confirmed") {
                $inquery->status = "تایید شده";
            } elseif ($inquery->status == "purchased") {
                $inquery->status = "خرید شده";
            }
            $inquery->commodity = DB::table('commodity')->where('inquiry_id', $inquiry_id)->get();
            foreach ($inquery->commodity as $file_item) {

                $file_item->file_commodity = DB::table('file_commodity')->where('commodity_id', $file_item->id)->pluck('path')->map(fn($path) => env('APP_URL') . $path)
                    ->toArray();

                // foreach ($file_item->file_commodity as $path_commodity) {
                //     $path_commodity->path = env('APP_URL') . "$path_commodity->path";
                // }
            }
            return response()->json([
                "status" => 200,
                "inquery" => $inquery,
            ], 200);
        } else {

            return response()->json([
                "status" => 403,
                "message" => "شما به این استعلام دسترسی ندارید.",
            ], 403);
        }
    }


    public function update(Request $request)
    {
        $roles = Auth::user()->roles;
        if (check_permission_inquiry($request->inquiry_id) || $roles == "general_manager" || $roles == "business_manager"  || $roles == "accounting_manager") {
            $validate = Validator::make($request->all(), [
                'inquiry_id' => "required|exists:inquiry,id",
                "number" => "required",
                "company_id" => "required|exists:companies,id",
                "description" => "nullable",
                "inquiry_file" => "nullable|array",
                "expire_date_time" => "required",
                "brand_ids" => 'required|array',
                "brand_ids.*" => "required|integer|exists:brands,id",
                "commodity" => "required|array",
                "commodity.*.persian_name" => "required",
                "commodity.*.english_name" => "required",
                "commodity.*.brand" => "required",
                "commodity.*.tecnical_code" => "required|string",
                "commodity.*.count" => "required|numeric",
                "commodity.*.accept_technical" => "required|in:بله,خیر",
                "commodity.*.type" => "required|in:عدد,متر,ست,دستگاه,لیتر,کیلوگرم",
                "commodity.*.file_commodity" => "nullable|array",
                "commodity.*.technical_description" => "nullable",
                "commodity.*.description" => "nullable",
            ]);
            if ($validate->fails()) {
                return response()->json([
                    "status" => 401,
                    "message" => $validate->errors(),
                ], 401);
            }

            $validated = $validate->validated();

            $get_commodity_id = DB::table('commodity')->where('inquiry_id', $request->inquiry_id)->get('id');

            DB::table('inquiry')->whereId($request->inquiry_id)->update([
                "number" => $request->number,
                'company_id' => $request->company_id,
                'expire_date_time' => $request->expire_date_time,
                'description' => $request->description ?? null,
            ]);

            if (isset($validated['brand_ids']) && is_array($validated['brand_ids'])) {
                DB::table("inquiry_brands")->where("inquiry_id", $request->inquiry_id)->delete();

                foreach ($validated['brand_ids'] as $brand_id) {
                    DB::table("inquiry_brands")->insert([
                        'inquiry_id' => $request->inquiry_id,
                        'brand_id' => $brand_id
                    ]);
                }
            }

            // Check if inquiry_file key exists and is not empty
            if (isset($request->inquiry_file) && !empty($request->inquiry_file)) {
                $inquiry_id = $request->inquiry_id;
                // DB::table('inquiry_file')->where('inquiry_id', $inquiry_id)->delete();

                foreach ($request->inquiry_file as $file) {
                    if (is_file($file)) {
                        $name = $file->getClientOriginalName();
                        $path = "files/inquiry_file/$inquiry_id";
                        Storage::putFileAs($path, $file, $name);
                        DB::table('inquiry_file')->insert([
                            "inquiry_id" => $inquiry_id,
                            'path' => "/$path/$name",
                        ]);
                    } /*elseif (!is_file($file)) {
                        $path = parse_url($file, PHP_URL_PATH);
                        DB::table('inquiry_file')->insert([
                            "inquiry_id" => $inquiry_id,
                            'path' => "$path",
                        ]);
                    }*/
                }
            }


            if ($request->commodity and $request->commodity != null) {
                delete_commodity_inquery($request->inquiry_id);
                foreach ($request->commodity as $item_commodity) {
                    $commodity_id = DB::table('commodity')->insertGetId([
                        // DB::table('commodity')->whereId($item_commodity->commodity_id)->update([
                        'inquiry_id' => $request->inquiry_id,
                        'persian_name' => $item_commodity['persian_name'],
                        'english_name' => $item_commodity['english_name'],
                        'brand' => $item_commodity['brand'],
                        'tecnical_code' => $item_commodity['tecnical_code'],
                        'type' => $item_commodity['type'],
                        'count' => $item_commodity['count'],
                        'accept_technical' => $item_commodity['accept_technical'],
                        'technical_description' => $item_commodity['technical_description'] ?? null,
                        'description' => $item_commodity['description'] ?? null,
                    ]);
                    // Check if file_commodity key exists and is not empty
                    if (isset($item_commodity["file_commodity"]) && !empty($item_commodity["file_commodity"])) {
                        if (is_array($item_commodity["file_commodity"])) {
                            foreach ($item_commodity["file_commodity"] as $item_commodity_file) {
                                if (is_file($item_commodity_file)) {
                                    $file = $item_commodity_file;
                                    $name = $file->getClientOriginalName();
                                    $path = "files/commodity_file/$request->inquiry_id/$commodity_id/";
                                    Storage::putFileAs($path, $file, "$name");
                                    DB::table('file_commodity')->insert([
                                        "commodity_id" => $commodity_id,
                                        'path' => "/files/commodity_file/$request->inquiry_id/$commodity_id/$name"
                                    ]);
                                } else {
                                    if ($get_commodity_id) {
                                        foreach ($get_commodity_id as $result) {
                                            DB::table('file_commodity')->where("commodity_id", $result->id)->update([
                                                "commodity_id" => $commodity_id,
                                            ]);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }

            update_rejected_date_inquery($request->inquiry_id);

            // MARK:-> save Log System
            $creator_name = Auth::user()->name;
            $company = DB::table('companies')->whereId($request->company_id)->first(['name']);
            $company_name = $company ? $company->name : 'نامشخص';
            $inquiry_number = $request->number ?? 'نامشخص';
            $type = "بروزرسانی استعلام با شما استعلام " . ($request->number ?? 'نامشخص');
            $description = "یک استعلام توسط $creator_name با شماره استعلامی $request->number برای شرکت $company_name بروزرسانی گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);
            // MARK:-> end save Log System


            return response()->json([
                "status" => 201,
                "message" => "استعلام $request->number با موفقیت ویرایش گردید.",
                "new_inquery" => $request->inquiry_id,
            ], 201);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به این استعلام دسترسی ندارید.",
            ], 403);
        }
    }


    public function profile($id)
    {
        $validate = Validator::make(['id' => $id], [
            "id" => "required|exists:inquiry,id"
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                "message" => $validate->errors(),
            ], 401);
        }
        $inquery_id = $id;
        $users_system = DB::table('users')
            ->leftJoin('units', 'users.unit_id', 'units.id')
            ->select([
                'users.id as user_id',
                'users.name as user_name',
                'users.roles as user_roles',
                'users.profile as user_profile',
                'units.name as unit_name',
            ])->get();
        foreach ($users_system as $item_users_system) {
            if ($item_users_system->user_profile) {
                $item_users_system->user_profile = env('APP_URL') . "$item_users_system->user_profile";
            }
        }


        $users_inquiry = DB::table('users')
            ->join('permission_inquiry', 'users.id', 'permission_inquiry.user_id')
            ->where('permission_inquiry.inquiry_id', $inquery_id)
            ->select([
                'users.id as user_id',
                'users.name as user_name',
                'users.roles as user_roles',
                'users.profile as user_profile',
            ])
            ->get();
        foreach ($users_inquiry as $item_users_inquiry) {
            if ($item_users_inquiry->user_profile) {
                $item_users_inquiry->user_profile = env('APP_URL') . "$item_users_inquiry->user_profile";
            }
        }
        $user = Auth::user();
        $permission_inquiry = DB::table('permission_inquiry')->where('inquiry_id', $inquery_id)->where('user_id', $user->id)->exists();
        if ($user->roles == "general_manager" || $user->roles == "inquiry_expert" || $user->roles == "business_manager" || $user->roles == "accounting_manager" || $permission_inquiry == true) {
            $inquery = DB::table('inquiry')->whereId($inquery_id)->first();
            $inquery->inquiry_file = DB::table('inquiry_file')->where('inquiry_id', $inquery->id)->get(['id', 'path']);
            foreach ($inquery->inquiry_file as $inquiry_file) {
                $inquiry_file->path = env('APP_URL') . "$inquiry_file->path";
            }
            // $inquery->inquiry_file = DB::table('inquiry_file')->where('inquiry_id', $inquery->id)->pluck('path')->map(function ($path) {
            //     return env('APP_URL') . $path;
            // })
            //     ->toArray();
            $inquery->value_of_inquiry = DB::table('accounting')->where('inquiry_id', $inquery->id)->sum('amount');
            $inquery->companies = DB::table('companies')->whereId($inquery->company_id)->first();
            $inquery->commodity  = DB::table('commodity')->where('inquiry_id', $inquery_id)->get();
            foreach ($inquery->commodity  as $file_item) {
                $file_item->answer_count = DB::table('answers')->where('commodity_id', $file_item->id)->count();

                $file_item->last_answer = DB::table('answers')
                    ->join('commodity', 'answers.commodity_id', 'commodity.id')
                    ->join('users', 'answers.user_id', 'users.id')
                    // ->join('units', 'users.unit_id', 'units.id')
                    ->select(['users.roles', 'users.name', 'answers.created_at as last_time'])
                    ->where('answers.commodity_id', $file_item->id)
                    ->orderByDesc('answers.created_at')->first();

                $file_item->file_commodity = DB::table('file_commodity')->where('commodity_id', $file_item->id)->get(['id', 'path']);
                foreach ($file_item->file_commodity as $commodity_file) {
                    $commodity_file->path = env('APP_URL') . "$commodity_file->path";
                }
                // $file_item->file_commodity = DB::table('file_commodity')->where('commodity_id', $file_item->id)->pluck('path')->map(function ($path) {
                //     return env('APP_URL') . $path;
                // })
                //     ->toArray();

                $file_item->accept_amount = DB::table('accounting')->where('commodity_id', $file_item->id)->first();
                if ($file_item->accept_amount) {
                    $file_item->accept_amount = $file_item->accept_amount->amount;
                } else {
                    $file_item->accept_amount = "ندارد";
                }
            }

            // Fetch brand IDs for this inquiry
            $brand_ids = DB::table('inquiry_brands')
                ->where('inquiry_brands.inquiry_id', $inquery_id)
                ->pluck('brand_id')
                ->toArray();
            $inquery->brand_ids = $brand_ids;

            return response()->json([
                "status" => 200,
                'users_system' => $users_system,
                'users_inquiry' => $users_inquiry,
                "inquery" => $inquery,
            ], 200);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به این استعلام دسترسی ندارید.",
            ], 403);
        }
    }



    public function company_inquery(Request $request, $company_id)
    {
        $validate = Validator::make(['company_id' => $company_id], [
            'company_id' => 'required|exists:companies,id'
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }

        $created_at = 'asc';
        if ($request->created_at) {
            $created_at = $request->created_at;
        }
        $company_inquery = DB::table('inquiry')->where('company_id', $company_id)->orderBy('created_at', 'desc');


        if ($request->has('search')) {
            $company_inquery = $company_inquery->where(function ($query) use ($request) {
                $query->where('inquiry.number', "LIKE", "%{$request->search}%");
            });
        }
        if ($request->has('status')) {
            $company_inquery = $company_inquery->where(function ($query) use ($request) {
                $query->where('inquiry.status', "LIKE", "%{$request->status}%");
            });
        }
        if ($request->has('created_at')) {
            $company_inquery = $company_inquery->orderBy('inquiry.created_at', $created_at);
        }


        $perPage = $request->query('per_page', 10);
        $page = $request->query('page', 1);

        $offset = ($page - 1) * $perPage;
        $total = $company_inquery->count();
        $company_inquery = $company_inquery->skip($offset)->take($perPage)->get();

        return response()->json([
            'status' => 200,
            'inquiry' => $company_inquery,
            "search_data" => $request->search,
            'pagination' => [
                'current_page' => (int)$page,
                'per_page' => $perPage,
                'total' => $total,
                'total_page' => ceil($total / $perPage)
            ]
        ], 200);
    }


    public function count_commodity_inquiry($inquiry_id)
    {
        $validate = Validator::make(["inquiry_id" => $inquiry_id], [
            'inquiry_id' => "required|exists:inquiry,id",
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                "message" => $validate->errors(),
            ], 401);
        }

        $count_inquiry = DB::table('commodity')->where('inquiry_id', $inquiry_id)->count();
        return response()->json([
            "status" => 200,
            "count_inquiry" => $count_inquiry,
        ], 200);
    }



    /*  public function commodity_answer(Request $request)
    {
        $validate = Validator::make($request->all(), [
            "inquiry_id" => "required|exists:inquiry,id",
            "user_id" => "required|exists:users,id",
            "commodity_id" => "required|exists:commodity,id",
            "offer_name_persian" => "required|string",
            "offer_name_english" => "required|string",
            "offer_brand" => "required|string",
            "builder_contry" => "required|string",
            "count" => "required",
            "builder_price" => "required|string",
            "duration_receipt" => "required|string",
            "commodity_code" => "required|string",
            "match" => "required|string",
            "company_order" => "required|string",
            "attached" => "required|string|in:بله,خیر",
            "description" => "nullable|string",
            "attached_file" => "array|nullable",
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                "message" => $validate->errors(),
            ], 401);
        }

        $check_permission = DB::table('permission_inquiry')->where('user_id', $request->user_id)->where('inquiry_id', $request->inquiry_id)->exists();
        $roles = Auth::user()->roles;
        if ($check_permission || $roles == "general_manager" || $roles == "business_manager" || $roles == "accounting_manager") {
            $answer_id = DB::table('answers')->insertGetId([
                'user_id' => $request->user_id,
                'commodity_id' => $request->commodity_id,
                'offer_name_persian' => $request->offer_name_persian,
                'offer_name_english' => $request->offer_name_english,
                'offer_brand' => $request->offer_brand,
                'builder_contry' => $request->builder_contry,
                'count' => $request->count,
                'builder_price' => $request->builder_price,
                'duration_receipt' => $request->duration_receipt,
                'commodity_code' => $request->commodity_code,
                'match' => $request->match,
                'company_order' => $request->company_order,
                'attached' => $request->attached,
                'description' => $request->description,
            ]);
            if ($request->attached_file) {
                foreach ($request->attached_file as $attached_file) {
                    $path = "files/attached_answers/$answer_id";
                    $file = $attached_file;
                    $name = $attached_file->getClientOriginalName();
                    Storage::putFileAs($path, $file, $name);
                    DB::table('attached_file')->insert([
                        'answer_id' => $answer_id,
                        'path' => "/files/attached_answers/$answer_id/$name",
                    ]);
                }
            }
            update_rejected_date_inquery($request->inquiry_id);
            return response()->json([
                "status" => 201,
                "message" => "جواب باموفقیت ثبت گردید."
            ], 201);
        } else {
            return response()->json([
                'status' => 403,
                "message" => "شما به این بخش دسترسی ندارد",
            ], 403);
        }
    }*/


    public function delete(Request $request)
    {
        if (admin_permission() == true) {

            $validate = Validator::make($request->all(), [
                'inquiry_id' => "required|exists:inquiry,id",
            ]);
            if ($validate->fails()) {
                return response()->json([
                    'status' => 401,
                    "message" => $validate->errors(),
                ], 401);
            }


            // MARK:-> save Log System
            $inquiry = DB::table('inquiry')->whereId($request->inquiry_id)->first();
            $creator_name = Auth::user()->name;
            $company_name = DB::table('companies')->whereId($inquiry->company_id)->first('name')->name;
            $inquiry_number = $inquiry->number ?? 'نامشخص';
            $type = "حذف استعلام با شما استعلام $inquiry_number";
            $description = "یک استعلام توسط $creator_name با شماره استعلامی $inquiry_number برای شرکت $company_name حذف گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);
            // MARK:-> end save Log System


            DB::table('permission_inquiry')->where('inquiry_id', $request->inquiry_id)->delete();
            DB::table('inquiry')->whereId($request->inquiry_id)->delete();
            delete_commodity_inquery($request->inquiry_id);
            delete_inquiry_attached($request->inquiry_id);

            return response()->json([
                "status" => 200,
                "message" => "استعلام با موفقیت حذف گردید."
            ], 200);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به این استعلام دسترسی ندارید.",
            ], 403);
        }
    }


    public function update_inquiry_status(Request $request)
    {

        if (admin_permission() == true) {

            $validate = Validator::make($request->all(), [
                'inquiry_id' => "required|exists:inquiry,id",
                'inquiry_status' => "required|in:under_review,rejected,confirmed,purchased",
            ]);
            if ($validate->fails()) {
                return response()->json([
                    'status' => 401,
                    "message" => $validate->errors(),
                ], 401);
            }

            DB::table('inquiry')->whereId($request->inquiry_id)->update(['status' => $request->inquiry_status]);
            update_rejected_date_inquery($request->inquiry_id);


            // MARK:-> save Log System
            $inquiry = DB::table('inquiry')->whereId($request->inquiry_id)->first();
            $creator_name = Auth::user()->name;
            $company_name = DB::table('companies')->whereId($inquiry->company_id)->first('name')->name;
            $type = "بروزرسانی وضعیت استعلام با شما استعلام $inquiry->number";
            $inquiry_number = $inquiry->number;
            $description = "وضعیت یک استعلام توسط $creator_name با شماره استعلامی $inquiry->number برای شرکت $company_name بروزرسانی گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);
            // MARK:-> end save Log System


            return response()->json([
                "status" => 200,
                "message" => "وضعیت استعلام با موفقیت ویرایش گردید."
            ], 200);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به این استعلام دسترسی ندارید.",
            ], 403);
        }
    }


    public function delete_inquiry_file(Request $request)
    {
        if (admin_permission() == true) {
            $validate = Validator::make($request->all(), [
                'inquiry_file_id' => 'required|exists:inquiry_file,id'
            ]);

            if ($validate->fails()) {
                return response()->json([
                    'status' => 401,
                    "message" => $validate->errors(),
                ], 401);
            }

            $get_data = DB::table('inquiry_file')->whereId($request->inquiry_file_id)->exists();
            if ($get_data == true) {


                // MARK:-> save Log System
                $get_inquiry_id = DB::table('inquiry_file')->whereId($request->inquiry_file_id)->first('inquiry_id');
                $inquiry = DB::table('inquiry')->whereId($get_inquiry_id->inquiry_id)->first('number')->number;
                $creator_name = Auth::user()->name;
                $inquiry_number = $inquiry->number ?? 'نامشخص';
                $type = "حذف پیوست استعلام با شما استعلام $inquiry_number";
                $description = "پیوست استعلام $inquiry_number توسط $creator_name حذف گردید.";
                $this->system_log->system_log($type, $description, $inquiry_number);
                // MARK:-> end save Log System

                $inquiry_path = DB::table('inquiry_file')->whereId($request->inquiry_file_id)->first();
                // foreach ($inquiry_path as $item) {
                Storage::delete($inquiry_path->path);
                $inquiry_path = DB::table('inquiry_file')->whereId($request->inquiry_file_id)->delete();
                // }
            }

            // MARK:-> save Log System
            /*  $get_inquiry_id = DB::table('inquiry_file')->whereId($request->inquiry_file_id)->first('inquiry_id');
            $inquiry = DB::table('inquiry')->whereId($get_inquiry_id->inquiry_id)->first('number')->number;
            $creator_name = Auth::user()->name;
            $inquiry_number = $inquiry->number ?? 'نامشخص';
            $type = "حذف پیوست استعلام با شما استعلام $inquiry_number";
            $description = "پیوست استعلام $inquiry_number توسط $creator_name حذف گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);*/
            // MARK:-> end save Log System

            return response()->json([
                'status' => 200,
                'message' => 'پیوست مورد نظر با موفقیت حذف گردید.'
            ], 200);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به این استعلام دسترسی ندارید.",
            ], 403);
        }
    }

    public function delete_commodity_file(Request $request)
    {
        if (admin_permission() == true) {
            $validate = Validator::make($request->all(), [
                'file_commodity_id' => 'required|exists:file_commodity,id'
            ]);

            if ($validate->fails()) {
                return response()->json([
                    'status' => 401,
                    "message" => $validate->errors(),
                ], 401);
            }
            $get_data = DB::table('file_commodity')->whereId($request->file_commodity_id)->exists();
            if ($get_data == true) {



                // MARK:-> save Log System
                $get_commdity_id = DB::table('file_commodity')->whereId($request->file_commodity_id)->first();
                $commodity = DB::table('commodity')->whereId($get_commdity_id->commodity_id)->first();
                $commodity_name = $commodity->persian_name ?? 'نامشخص';
                $creator_name = Auth::user()->name;
                $type = "حذف پیوست کالا  $commodity_name";
                $description = "پیوست $commodity_name تست توسط $creator_name حذف گردید.";
                $this->system_log->system_log($type, $description);
                // MARK:-> end save Log System

                $commodity_path = DB::table('file_commodity')->whereId($request->file_commodity_id)->first();
                // foreach ($commodity_path as $item) {
                Storage::delete($commodity_path->path);
                $commodity_path = DB::table('file_commodity')->whereId($request->file_commodity_id)->delete();
                // }
            }

            return response()->json([
                'status' => 200,
                'message' => 'پیوست مورد نظر با موفقیت حذف گردید.'
            ], 200);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به این استعلام دسترسی ندارید.",
            ], 403);
        }
    }
}
