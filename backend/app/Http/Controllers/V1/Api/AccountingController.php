<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use SystemLog;

class AccountingController extends Controller
{
    protected $system_log;
    public function __construct(SystemLog $system_log)
    {
        $this->system_log = $system_log;
    }

    public function index($commodity_id)
    {
        $validate = Validator::make(['commodity_id' => $commodity_id], [
            'commodity_id' => 'required|exists:commodity,id',
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }

        if (check_permission($commodity_id) == true) {
            $data = DB::table('accounting')->where('commodity_id', $commodity_id)->orderBy('created_at')->get();
            foreach ($data as $item) {
                $item->accounting_atached = DB::table('attached_file')->where('information_commodity_id', $item->id)->get('path');
                foreach ($item->accounting_atached as $path_atached) {
                    $path_atached->path = env('APP_URL') . "$path_atached->path";
                }
            }

            return response()->json([
                'status' => 200,
                "commodity_accounting" => $data,
            ], 200);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به بخش حسابداری دسترسی ندارید.",
            ], 403);
        }
    }

    public function create($commodity_id)
    {

        $validate = Validator::make(['commodity_id' => $commodity_id], [
            'commodity_id' => 'required|exists:commodity,id',
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }

        if (check_permission($commodity_id) == true) {
            $data = DB::table('accounting')->where('commodity_id', $commodity_id)->get();
            foreach ($data as $item) {
                $item->accounting_atached = DB::table('attached_file')->where('information_commodity_id', $item->id)->get('path');
                foreach ($item->accounting_atached as $path_atached) {
                    $path_atached->path = env('APP_URL') . "$path_atached->path";
                }
            }

            return response()->json([
                'status' => 200,
                "commodity_accounting" => $data,
            ], 200);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به بخش حسابداری دسترسی ندارید.",
            ], 403);
        }
    }

    public function store(Request $request)
    {
        $roles  = Auth::user()->roles;
        if ($roles == "business_expert") {
            return response()->json([
                'status' => 403,
                'message' => "شما دسترسی به این بخش ندارید.",
            ], 403);
        } else {
            // if ($roles == "accounting_expert" || $roles == "general_manager" || $roles == "business_manager" || check_permission($request->commodity_id) == true) {
            if (check_permission($request->commodity_id) == true) {
                $validate = Validator::make($request->all(), [
                    'commodity_id' => 'required|exists:commodity,id',
                    'inquiry_id' => 'required|exists:inquiry,id',
                    'amount' => 'required',
                    'doller_price' => 'required',
                    'percent' => 'required',
                    'price_transmission' => 'required',
                    'company_price_transmission' => 'required',
                    'final_price' => 'required',
                    'tax_percent' => 'required',
                    'description' => 'nullable|string',
                    'atached_path' => "nullable|array",
                    'sana_price' => 'nullable',
                ]);
                if ($validate->fails()) {
                    return response()->json([
                        'status' => 401,
                        'message' => $validate->errors(),
                    ], 401);
                }

                $accounting_id = DB::table('accounting')->insertGetId([
                    'commodity_id' => $request->commodity_id,
                    'inquiry_id' => $request->inquiry_id,
                    'amount' => intval(str_replace(",", "", $request->amount)),
                    'doller_price' => intval(str_replace(",", "", $request->doller_price)),
                    'percent' => intval(str_replace(",", "", $request->percent)),
                    'price_transmission' => intval(str_replace(",", "", $request->price_transmission)),
                    'company_price_transmission' => intval(str_replace(",", "", $request->company_price_transmission)),
                    "final_price" => $request->final_price,
                    'tax_percent' => $request->tax_percent,
                    'description' => $request->description,
                    'sana_price' => $request->sana_price,
                ]);
                if ($request->atached_path) {
                    foreach ($request->atached_path as $item_path) {
                        $file = $item_path;
                        $name = $file->getClientOriginalName();
                        $path = "files/commodity_file/$request->commodity_id/$accounting_id";
                        Storage::putFileAs($path, $file, $name);
                        DB::table('attached_file')->insert([
                            "information_commodity_id" => $accounting_id,
                            'path' => "/files/commodity_file/$request->commodity_id/$accounting_id/$name"
                        ]);
                    }
                }

                // MARK:-> save Log System
                $creator_name = Auth::user()->name;
                $commodity_data = DB::table('commodity')->whereId($request->commodity_id)->first(['persian_name', 'inquiry_id']);
                $inquiry_number = DB::table('inquiry')->whereId($commodity_data->inquiry_id)->first('number')->number;
                $type = " ساخت فرم حسابداری برای کالا $commodity_data->persian_name و شماره استعلام $inquiry_number";
                $description = "فرم حسابداری توسط $creator_name برای کالا $commodity_data->persian_name برای شماره استعلام $inquiry_number ثبت گردید.";
                $this->system_log->system_log($type, $description, $inquiry_number);
                // MARK:-> end save Log System

                return response()->json([
                    'status' => 201,
                    'message' => "فرم حسابداری با موفقیت ثبت گردید.",
                ], 201);
            } else {
                return response()->json([
                    "status" => 403,
                    "message" => "شما به بخش حسابداری دسترسی ندارید.",
                ], 403);
            }
        }
    }

    public function edit($accounting_id)
    {
        if (Auth::user()->roles == 'business_expert') {
            return response()->json([
                "status" => 403,
                "message" => "شما به بخش حسابداری دسترسی ندارید.",
            ], 403);
        } else {
            if (admin_permission() == true) {

                $validate = Validator::make(['accounting_id' => $accounting_id], [
                    'accounting_id' => 'required|exists:accounting,id',
                ]);
                if ($validate->fails()) {
                    return response()->json([
                        'status' => 401,
                        'message' => $validate->errors(),
                    ], 401);
                }

                $data = DB::table('accounting')->whereId($accounting_id)->first();
                $data->atached_path = DB::table('attached_file')->where('information_commodity_id', $data->id)
                    ->pluck('path')
                    ->map(fn($path) => env('APP_URL') . $path)
                    ->toArray();

                return response()->json([
                    'status' => 200,
                    "commodity_accounting" => $data,
                ], 200);
            } else {
                return response()->json([
                    "status" => 403,
                    "message" => "شما به بخش حسابداری دسترسی ندارید.",
                ], 403);
            }
        }
    }

    public function update(Request $request)
    {
        if (Auth::user()->roles == 'business_expert') {
            return response()->json([
                "status" => 403,
                "message" => "شما به بخش حسابداری دسترسی ندارید.",
            ], 403);
        } else {
            if (admin_permission() == true) {

                $validate = Validator::make($request->all(), [
                    'accounting_id' => 'required|exists:accounting,id',
                    'commodity_id' => 'required|exists:commodity,id',
                    'amount' => 'required',
                    'doller_price' => 'required',
                    'percent' => 'required',
                    'price_transmission' => 'required',
                    'company_price_transmission' => 'required',
                    'final_price' => 'required',
                    'tax_percent' => 'required',
                    'description' => 'nullable|string',
                    'atached_path' => "nullable|array",
                    'sana_price' => 'nullable',
                ]);
                if ($validate->fails()) {
                    return response()->json([
                        'status' => 401,
                        'message' => $validate->errors(),
                    ], 401);
                }



                DB::table('accounting')->whereId($request->accounting_id)->update([
                    'commodity_id' => $request->commodity_id,
                    'amount' => intval(str_replace(",", "", $request->amount)),
                    'doller_price' => intval(str_replace(",", "", $request->doller_price)),
                    'percent' => intval(str_replace(",", "", $request->percent)),
                    'price_transmission' => intval(str_replace(",", "", $request->price_transmission)),
                    'company_price_transmission' => intval(str_replace(",", "", $request->company_price_transmission)),
                    "final_price" => $request->final_price,
                    'tax_percent' => $request->tax_percent,
                    'description' => $request->description,
                    'sana_price' => $request->sana_price,
                ]);
                if ($request->atached_path) {
                    foreach ($request->atached_path as $item_path) {
                        if (is_file($item_path)) {
                            $file = $item_path;
                            $name = $file->getClientOriginalName();
                            $path = "files/commodity_file/$request->commodity_id/$request->accounting_id";
                            Storage::putFileAs($path, $file, $name);
                            DB::table('attached_file')->insert([
                                "information_commodity_id" => $request->accounting_id,
                                'path' => "/files/commodity_file/$request->commodity_id/$request->accounting_id/$name"
                            ]);
                        }
                    }
                }



                // MARK:-> save Log System
                $creator_name = Auth::user()->name;
                $commodity_data = DB::table('commodity')->whereId($request->commodity_id)->first(['persian_name', 'inquiry_id']);
                $inquiry_number = DB::table('inquiry')->whereId($commodity_data->inquiry_id)->first('number')->number;
                $type = " بروزرسانی فرم حسابداری برای کالا $commodity_data->persian_name و شماره استعلام $inquiry_number";
                $description = "فرم حسابداری توسط $creator_name برای کالا $commodity_data->persian_name برای شماره استعلام $inquiry_number بروزرسانی گردید.";
                $this->system_log->system_log($type, $description, $inquiry_number);
                // MARK:-> end save Log System

                return response()->json([
                    'status' => 201,
                    'message' => "فرم حسابداری با موفقیت ویرایش گردید.",
                ], 201);
            } else {
                return response()->json([
                    "status" => 403,
                    "message" => "شما به بخش حسابداری دسترسی ندارید.",
                ], 403);
            }
        }
    }

    public function delete(Request $request)
    {
        if (admin_permission() == true) {

            $validate = Validator::make($request->all(), [
                'accounting_id' => 'required|exists:accounting,id',
            ]);
            if ($validate->fails()) {
                return response()->json([
                    'status' => 401,
                    'message' => $validate->errors(),
                ], 401);
            }

            $accounting_data = DB::table('accounting')->whereId($request->accounting_id)->first('commodity_id');

            delete_accounting($request->accounting_id);



            // MARK:-> save Log System
            $creator_name = Auth::user()->name;
            $commodity_data = DB::table('commodity')->whereId($accounting_data->commodity_id)->first(['persian_name', 'inquiry_id']);
            $inquiry_number = DB::table('inquiry')->whereId($commodity_data->inquiry_id)->first('number')->number;
            $type = " حذف فرم حسابداری برای کالا $commodity_data->persian_name و شماره استعلام $inquiry_number";
            $description = "فرم حسابداری توسط $creator_name برای کالا $commodity_data->persian_name برای شماره استعلام $inquiry_number حذف گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);
            // MARK:-> end save Log System

            return response()->json([
                'status' => 200,
                "message" => 'فرم حسابداری با موفقیت حذف گردید.'
            ], 200);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به بخش حسابداری دسترسی ندارید.",
            ], 403);
        }
    }
}
