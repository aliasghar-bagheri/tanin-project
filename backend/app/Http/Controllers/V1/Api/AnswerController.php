<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use App\Models\Answer;
use App\Models\Commodity;
use App\Models\ProformaInvoice;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationData;
use Morilog\Jalali\Jalalian;
use SystemLog;

class AnswerController extends Controller
{
    protected $system_log;
    public function __construct(SystemLog $system_log)
    {
        $this->system_log = $system_log;
    }
    public function commodity_details($commodity_id)
    {
        $validate = Validator::make(['commodity_id' => $commodity_id], [
            'commodity_id' => 'required|exists:commodity,id'
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }

        $data = DB::table('commodity')->whereId($commodity_id)->first();
        $data->inquiry_number = DB::table('inquiry')->whereId($data->inquiry_id)->first('number')->number;
        $data->last_answer = DB::table('answers')
            ->join('commodity', 'answers.commodity_id', 'commodity.id')
            ->join('users', 'answers.user_id', 'users.id')
            // ->join('units', 'users.unit_id', 'units.id')
            ->select([
                // 'units.name as unit_name',
                'answers.created_at',
                'users.name as user_name',
                'users.roles'
            ])
            ->where('answers.commodity_id', $data->id)
            ->orderByDesc('answers.created_at')->first();
        // $data->last_answer->created_at = Jalalian::fromDateTime($data->last_answer->created_at)->format("Y/m/d");

        $data->attached = DB::table('file_commodity')->where('commodity_id', $data->id)->get(['id', 'path']);

        foreach ($data->attached as $file_item) {
            $file_item->path = env('APP_URL') . "$file_item->path";
        }
        $data->company = DB::table('inquiry')
            ->join('companies', 'inquiry.company_id', 'companies.id')
            ->select([
                'inquiry.id as inquiry_id',
                'inquiry.created_at as inquiry_created',
                'inquiry.expire_date_time',
                'companies.name as companies_name',
            ])->first();
        $data->commodity_answers = DB::table('answers')
            ->join('users', 'answers.user_id', 'users.id')->where('answers.commodity_id', $data->id)
            ->select([
                'users.name as user_name',
                'users.profile as user_profile',
                'answers.id',
                'answers.commodity_id',
                'answers.offer_name_persian',
                'answers.offer_name_english',
                'answers.offer_brand',
                'answers.builder_contry',
                'answers.currency_unit',
                'answers.count',
                'answers.builder_price',
                'answers.duration_receipt',
                'answers.commodity_code',
                'answers.match',
                'answers.company_order',
                'answers.purchase_country',
                'answers.attached',
                'answers.description',
                'answers.created_at',
                'answers.updated_at',
                'answers.approved'
            ])->orderBy('answers.created_at', 'desc')->get();
        foreach ($data->commodity_answers as $commodity_answer_item) {
            $commodity_answer_item->user_profile = env('APP_URL') . "$commodity_answer_item->user_profile";
            if ($commodity_answer_item->attached == "بله") {
                $commodity_answer_item->commodity_answer_path = DB::table('attached_file')->where('answer_id', $commodity_answer_item->id)->get(['answer_id','path']);
                foreach ($commodity_answer_item->commodity_answer_path as $item_answer_path) {
                    $item_answer_path->path = env("APP_URL") . "$item_answer_path->path";
                }
            }
            $commodity_answer_item->comments_answers = DB::table('comments')->where('comments.answer_id', $commodity_answer_item->id)
                ->join('users', 'comments.user_id', 'users.id')
                ->select([
                    'users.name as user_name',
                    'users.profile',
                    'comments.id as comment_id',
                    'comments.user_id',
                    'comments.answer_id',
                    'comments.font_type',
                    'comments.description',
                    // 'comments.forward_to',
                    'comments.created_at',
                    'comments.updated_at',
                ])->orderBy('comments.created_at', 'desc')->get();
            foreach ($commodity_answer_item->comments_answers as $details_comments_user) {
                // forward to ....
                $details_comments_user->forward_to = DB::table('comment_forward_users')->where('comment_id',$details_comments_user->comment_id)->get();
                foreach ($details_comments_user->forward_to as $forward_to_item) {
                    $forward_to_item->forward_to = DB::table('users')->where('id',$forward_to_item->user_id)->first(['id','name','profile','roles']);
                    $forward_to_item->forward_to->profile = env("APP_URL") . $forward_to_item->forward_to->profile;
                }
                $details_comments_user->profile = env('APP_URL') . "$details_comments_user->profile";
            }
        }

        $permission = DB::table('permission_inquiry')
            ->join('users', 'permission_inquiry.user_id', 'users.id')
            ->where('permission_inquiry.inquiry_id', $data->inquiry_id)
            ->select([
                'users.id as user_id',
                'users.name',
                'users.roles',
                'users.profile',
            ])->get();
        foreach ($permission as $permission_item) {
            $permission_item->profile = env("APP_URL") . "$permission_item->profile";
        }

        $admins_system = DB::table('users')
            ->orWhere('roles', 'general_manager')
            ->orWhere('roles', 'business_manager')
            ->orWhere('roles', 'accounting_manager')
            ->get();
        foreach ($admins_system as $admins_system_item) {
            $admins_system_item->profile = env("APP_URL") . "$admins_system_item->profile";
        }

        $data->accounting = DB::table('accounting')->where('commodity_id', $data->id)->orderBy('created_at','desc')->get();
        foreach ($data->accounting as $accounting_path) {
            $accounting_path->accounting_atached = DB::table('attached_file')->where('information_commodity_id', $accounting_path->id)->pluck('path')
                ->map(fn($path) => env('APP_URL') . $path)
                ->toArray();
            // foreach ($accounting_path->accounting_atached as $path_atached) {
            //     $path_atached->path = env('APP_URL') . "$path_atached->path";
            // }
        }

        return response()->json([
            'status' => 200,
            'data' => $data,
            'permission' => $permission,
            'admins_system' => $admins_system,
        ], 200);
    }


    public function store(Request $request)
    {
        $check_permission = DB::table('permission_inquiry')->where('user_id', Auth::user()->id)->where('inquiry_id', $request->inquiry_id)->exists();
        // $check_permission = DB::table('permission_inquiry')->where('user_id', $request->user_id)->where('inquiry_id', $request->inquiry_id)->exists();
        $roles = Auth::user()->roles;
        if ($check_permission == true || $roles == "general_manager" || $roles == "business_manager" || $roles == "accounting_manager") {

            $validate = Validator::make($request->all(), [
                "inquiry_id" => "required|exists:inquiry,id",
                "commodity_id" => "required|exists:commodity,id",
                "offer_name_persian" => "required|string",
                "offer_name_english" => "required|string",
                "offer_brand" => "required|string",
                "builder_contry" => "required|string",
                "purchase_country" => "required|string",
                "count" => "required",
                "currency_unit" => "required",
                "builder_price" => "required|numeric",
                "duration_receipt" => "required|string",
                "commodity_code" => "required|string",
                "match" => "required|string",
                "company_order" => "required|string",
                // "buy_sell_country"=>"required",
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

            $answer_id = DB::table('answers')->insertGetId([
                'user_id' => Auth::user()->id,
                // 'user_id' => $request->user_id,
                'commodity_id' => $request->commodity_id,
                'offer_name_persian' => $request->offer_name_persian,
                'offer_name_english' => $request->offer_name_english,
                'offer_brand' => $request->offer_brand,
                'builder_contry' => $request->builder_contry,
                'purchase_country' => $request->purchase_country,
                'count' => $request->count,
                'builder_price' => $request->builder_price,
                'duration_receipt' => $request->duration_receipt,
                'commodity_code' => $request->commodity_code,
                // 'buy_sell_country' => $request->buy_sell_country,
                'match' => $request->match,
                'currency_unit' => $request->currency_unit,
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




            // MARK:-> save Log System
            $creator_name = Auth::user()->name;
            $commodity_data = DB::table('commodity')->whereId($request->commodity_id)->first(['persian_name', 'inquiry_id']);
            $inquiry_number = DB::table('inquiry')->whereId($commodity_data->inquiry_id)->first('number')->number;
            $type = " ثبت جواب برای کالا $commodity_data->persian_name و شماره استعلام $inquiry_number";
            $description = "جواب توسط $creator_name برای کالا $commodity_data->persian_name برای شماره استعلام $inquiry_number ثبت گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);
            // MARK:-> end save Log System

            return response()->json([
                "status" => 201,
                "answer" => $answer_id,
                "message" => "اطلاعات کالا با موفقیت ثبت گردید."
            ], 201);
        } else {
            return response()->json([
                'status' => 403,
                "message" => "شما به این بخش دسترسی ندارد",
            ], 403);
        }
    }

    public function edit($id)
    {
        $validate = Validator::make(['id' => $id], [
            'id' => 'required|exists:answers,id'
        ]);

        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }
        $answer = DB::table('answers')
            ->whereId($id)
            ->first();
            $answer->attached_file = DB::table('attached_file')->where('answer_id',$id)->get(['id','path']);
            foreach($answer->attached_file as $attached_file_item){
                $attached_file_item->path = env('APP_URL') . "$attached_file_item->path";
            }

        // $answer->attached_file = DB::table('attached_file')->where('answer_id', $answer->id)->pluck('path')->map(fn($path) => env('APP_URL') . "$path")->toArray();

        return response()->json([
            'status' => 200,
            'result' => $answer
        ], 200);
    }

    public function update(Request $request)
    {
        $roles = Auth::user()->roles;
        if ($roles == "general_manager" || $roles == "business_manager" || $roles == "accounting_manager") {
            $validate = Validator::make($request->all(), [
                "answer_id" => "required|exists:answers,id",
                "inquiry_id" => "required|exists:inquiry,id",
                "commodity_id" => "required|exists:commodity,id",
                "offer_name_persian" => "required|string",
                "offer_name_english" => "required|string",
                "offer_brand" => "required|string",
                "builder_contry" => "required|string",
                "purchase_country" => "required|string",
                "count" => "required",
                "currency_unit" => "required",
                "builder_price" => "required|string",
                "duration_receipt" => "required|string",
                "commodity_code" => "required|string",
                "match" => "required|string",
                // "buy_sell_country"=>"required",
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

           $update_answer = DB::table('answers')->whereId($request->answer_id)->update([
                // 'user_id' => $request->user_id,
                'commodity_id' => $request->commodity_id,
                'offer_name_persian' => $request->offer_name_persian,
                'offer_name_english' => $request->offer_name_english,
                'offer_brand' => $request->offer_brand,
                'builder_contry' => $request->builder_contry,
                'purchase_country' => $request->purchase_country,
                'count' => $request->count,
                'currency_unit' => $request->currency_unit,
                'builder_price' => $request->builder_price,
                'duration_receipt' => $request->duration_receipt,
                'commodity_code' => $request->commodity_code,
                // 'buy_sell_country' => $request->buy_sell_country,
                'match' => $request->match,
                'company_order' => $request->company_order,
                'attached' => $request->attached,
                'description' => $request->description,
            ]);
            if ($request->attached == "بله") {
                if ($request->attached_file) {

                    foreach ($request->attached_file as $attached_file) {
                        if (is_file($attached_file)) {
                            $path = "files/attached_answers/$request->answer_id";
                            $file = $attached_file;
                            $name = $attached_file->getClientOriginalName();
                            Storage::putFileAs($path, $file, $name);
                            DB::table('attached_file')->insert([
                                'answer_id' => $request->answer_id,
                                'path' => "/files/attached_answers/$request->answer_id/$name",
                            ]);
                        }
                    }
                }
            } elseif ($request->attached == "خیر") {
                // delete attache file answers
                delete_answer_attach($request->answer_id);
            }
            update_rejected_date_inquery($request->inquiry_id);




            // MARK:-> save Log System
            $creator_name = Auth::user()->name;
            $commodity_data = DB::table('commodity')->whereId($request->commodity_id)->first(['persian_name', 'inquiry_id']);
            $inquiry_number = DB::table('inquiry')->whereId($commodity_data->inquiry_id)->first('number')->number;
            $type = " بروزرسانی جواب برای کالا $commodity_data->persian_name و شماره استعلام $inquiry_number";
            $description = "جواب توسط $creator_name برای کالا $commodity_data->persian_name برای شماره استعلام $inquiry_number بروزرسانی گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);
            // MARK:-> end save Log System

            return response()->json([
                "status" => 200,
                "message" => "جواب باموفقیت بروزرسانی گردید.",
                "update_answer" => $update_answer
            ], 200);
        } else {
            return response()->json([
                'status' => 403,
                "message" => "شما به این بخش دسترسی ندارد",
            ], 403);
        }
    }

    public function delete(Request $request)
    {
        if (admin_permission() == true) {
            $validate = Validator::make($request->all(), [
                'answer_id' => 'required|exists:answers,id'
            ]);
            if ($validate->fails()) {
                return response()->json([
                    'status' => 401,
                    'message' => $validate->errors()
                ], 401);
            }
            $answer_info = DB::table('answers')->whereId($request->answer_id)->first(['commodity_id']);

            DB::table('answers')->whereId($request->answer_id)->delete();
            // delete attache file answers
            delete_answer_attach($request->answer_id);

            // MARK:-> save Log System
            $creator_name = Auth::user()->name;
            $commodity_data = DB::table('commodity')->whereId($answer_info->commodity_id)->first(['persian_name', 'inquiry_id']);
            $inquiry_number = DB::table('inquiry')->whereId($commodity_data->inquiry_id)->first('number')->number;
            $type = " حذف جواب برای کالا $commodity_data->persian_name و شماره استعلام $inquiry_number";
            $description = "جواب توسط $creator_name برای کالا $commodity_data->persian_name برای شماره استعلام $inquiry_number حذف گردید.";
            $this->system_log->system_log($type, $description, $inquiry_number);
            // MARK:-> end save Log System

            return response()->json([
                "status" => 200,
                "message" => "جواب باموفقیت حذف گردید."
            ], 200);
        } else {
            return response()->json([
                'status' => 403,
                "message" => "شما به این بخش دسترسی ندارد",
            ], 403);
        }
    }

    public function download_attached(Request $request)
    {
        $path = str_replace(env("APP_URL"), "", $request->path);

        $validate = Validator::make(['path' => $path], [
            'path' => 'required',
        ]);

        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }

        $download_file = DB::table('attached_file')->where('path', $path)->first();

        if (!$download_file) {
            $download_file = DB::table('inquiry_file')->where('path', $path)->first();
        }

        if (!$download_file) {
            $download_file = DB::table('file_commodity')->where('path', $path)->first();
        }

        if (!$download_file) {
            $messageRecord = DB::table('messages')
                ->where('message', 'LIKE', "%$path%")
                ->first();

            if ($messageRecord) {
                $download_file = str_replace(env("APP_URL"), "", $messageRecord->message);
            }
        }

        if (!$download_file) {
            return response()->json([
                'status' => 404,
                'message' => 'فایل یافت نشد'
            ], 404);
        }

        $filePath = public_path(is_string($download_file) ? $download_file : ($download_file->path ?? $download_file->message));
        if (!file_exists($filePath)) {
            return response()->json([
                'status' => 404,
                'message' => 'فایل وجود ندارد'
            ], 404);
        }

        return response()->download($filePath);
    }

    public function delete_attached(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'id' => 'required|exists:attached_file,id'
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }
        $file = DB::table('attached_file')->whereId($request->id)->first();
        if($file->path){
            Storage::delete($file->path);
        }
        DB::table('attached_file')->whereId($request->id)->delete();
        return response()->json([
            'status' => 200,
            'message' => 'فایل باموفقیت حذف گردید.'
        ], 200);
    }

    public function approve_answer(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'answer_id' => 'required|exists:answers,id'
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }

        // find answer and update approved and update proforma invoice
        $answer = Answer::find($request->answer_id);
        
        if (!$answer) {
            return response()->json([
                'status' => 404,
                'message' => 'Answer not found.',
            ], 404);
        }
        
        $answer->approved = true;
        $answer->save();
        
        $commodity = Commodity::find($answer->commodity_id);
        
        if (!$commodity) {
            return response()->json([
                'status' => 404,
                'message' => 'Commodity not found for this answer.',
            ], 404);
        }
        $proforma_invoice = \App\Models\ProformaInvoice::where('inquiry_id', $commodity->inquiry_id)->first();
        
        if (!$proforma_invoice) {
            return response()->json([
                'status' => 404,
                'message' => 'Proforma invoice not found for this inquiry.',
            ], 404);
        }
        
        // Get the default tax record (ID = 1)
        $default_tax = \App\Models\Tax::first();
        $tax_id = $default_tax ? $default_tax->id : 1;
        
        $proforma_invoice->update([
            'commodity_code' => $answer->commodity_code,
            'count' => $answer->count,
            'unit' => $answer->currency_unit,
            'amount' => $answer->builder_price,
            'total_amount' => $answer->builder_price * $answer->count,
            'discount_amount' => 0,
            'after_discount_amount' => $answer->builder_price * $answer->count,
            'tax' => $tax_id,
            'final_amount' => $answer->builder_price * $answer->count,
        ]);
        return response()->json([
            'status' => 200,
            'proforma_invoice' => $proforma_invoice,
            'update_answer' => $answer,
            'message' => 'جواب باموفقیت تایید گردید.'
        ], 200);
    }
}
