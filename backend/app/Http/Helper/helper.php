<?php

use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

function authcheck()
{
    $check = false;
    if (Auth::check()) {
        $check = true;
    }
    return $check;
}

class SystemLog
{
    function system_log($type, $description, $inquiry_number = null)
    {
        $user_id = Auth::user()->id;
        $user_name = Auth::user()->name;
        $date = Carbon::now();
        DB::table('system_logs')->insert([
            'user_id' => $user_id,
            'user_name' => $user_name,
            'inquiry_number' => $inquiry_number,
            'description' => $description,
            'type' => $type,
        ]);
    }
}


function delete_commodity_inquery($inquiry_id)
{
    $commodity_data = DB::table('commodity')->where('inquiry_id', $inquiry_id)->exists();
    if ($commodity_data) {
        // Get all commodity IDs for this inquiry
        $commodities = DB::table('commodity')->where('inquiry_id', $inquiry_id)->get('id');
        
        foreach ($commodities as $commodity) {
            // Delete file_commodity records and their files from storage
            $file_commodities = DB::table('file_commodity')->where('commodity_id', $commodity->id)->get();
            foreach ($file_commodities as $file_commodity) {
                // Delete the actual file from storage
                Storage::delete($file_commodity->path);
            }
            // Delete file_commodity records
            DB::table('file_commodity')->where('commodity_id', $commodity->id)->delete();
            
            // Delete any answers related to this commodity
            DB::table('answers')->where('commodity_id', $commodity->id)->delete();
            
            // Delete any accounting records related to this commodity
            DB::table('accounting')->where('commodity_id', $commodity->id)->delete();
        }
        
        // Finally, delete the commodities themselves
        DB::table('commodity')->where('inquiry_id', $inquiry_id)->delete();
    }
}

function delete_attach_inquiry($inquiry_id, $path)
{
    $inquiry_data = DB::table('inquiry')->whereId($inquiry_id)->first('id');
    if ($inquiry_data) {
        if (!is_file($path)) {
            $url = $path;
            $path = parse_url($url, PHP_URL_PATH);
            $cleanPath = ltrim($path, '/');
            $not_path = DB::table('inquiry_file')->where('inquiry_id', $inquiry_data->id)->whereNot('path', $cleanPath)->delete();
            // foreach ($not_path as $value) {
            //     $not_path = DB::table('inquiry_file')->whereNot('path',$cleanPath)->delete();
            // }
            // DB::table('inquiry_file')->insert([
            //     'inquiry_id'=> $inquiry_data->id,
            //     'path'=>$cleanPath
            // ]);

        }
    }
}


function delete_inquiry_attached($inquiry_id)
{
    $get_data = DB::table('inquiry_file')->where('inquiry_id', $inquiry_id)->exists();
    if ($get_data == true) {
        $inquiry_path = DB::table('inquiry_file')->where('inquiry_id', $inquiry_id)->get();
        foreach ($inquiry_path as $item) {
            Storage::delete($item->path);
        }
    }
}



function englishNumber($numbers)
{
    $persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    $englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    return str_replace($persianNumbers, $englishNumbers, $numbers);
}

function persianNumber($numbers)
{
    $persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    $englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    return str_replace($englishNumbers, $persianNumbers, $numbers);
}


function duplicate_permmision($user_id, $inquiry_id)
{
    $chech_duplicate = DB::table('permission_inquiry')->where('user_id', $user_id)->where('inquiry_id', $inquiry_id)->exists();
    if ($chech_duplicate == true) {
        DB::table('permission_inquiry')->where('user_id', $user_id)->where('inquiry_id', $inquiry_id)->delete();
    }
}


function update_rejected_date_inquery($inquiry_id)
{
    DB::table('inquiry')->whereId($inquiry_id)->update([
        'updated_at' => DB::raw('NOW()'),
    ]);

    $inquiry_status = DB::table('inquiry')->whereId($inquiry_id)->first('status');
    if ($inquiry_status == 'under_review') {
        DB::table('reject_inquiry')->where('inquiry_id', $inquiry_id)->updateOrInsert([
            "jected_date" => Carbon::now()->addMonth(3),
            'type' => 'under_review',
        ]);
    }
}


function delete_answer_attach($answer_id)
{
    $attached_file = DB::table('attached_file')->where('answer_id', $answer_id)->get();
    if (sizeof($attached_file) != 0) {
        foreach ($attached_file as $file_item) {
            $file_item->path = Storage::delete($file_item->path);
        }
        DB::table('attached_file')->where('answer_id', $answer_id)->delete();
    }
}


function check_permission($commodity_id)
{
    $status_permission = false;
    $inquiry_id = DB::table('commodity')->whereId($commodity_id)->first();
    $user = Auth::user();
    $permission_inquiry = DB::table('permission_inquiry')
        ->join('users', 'permission_inquiry.user_id', 'users.id')
        ->where('users.roles', 'accounting_expert')->where('permission_inquiry.inquiry_id', $inquiry_id->inquiry_id)->where('permission_inquiry.user_id', $user->id)->exists();
    if ($user->roles == "general_manager" || $user->roles == "accounting_manager" || $user->roles == "business_manager" || $permission_inquiry == true) {
        $status_permission = true;
    }

    return $status_permission;
}

function check_permission_inquiry($inquiry_id)
{
    $status_permission = false;
    // $inquiry_id = DB::table('commodity')->whereId($commodity_id)->first();
    $user = Auth::user();
    $permission_inquiry = DB::table('permission_inquiry')
        ->join('users', 'permission_inquiry.user_id', 'users.id')
        ->where('users.roles', 'accounting_expert')->where('permission_inquiry.inquiry_id', $inquiry_id)->where('permission_inquiry.user_id', $user->id)->exists();
    if ($user->roles == "general_manager" || $user->roles == "inquiry_expert" || $user->roles == "business_manager" || $user->roles == "accounting_manager" || $permission_inquiry == true) {
        $status_permission = true;
    }

    return $status_permission;
}

function delete_accounting_attach($accounting_id)
{
    $attached_path = DB::table('attached_file')->where('information_commodity_id', $accounting_id)->get('path');
    if ($attached_path) {
        foreach ($attached_path as $item) {
            Storage::delete($item->path);
        }
    }
    DB::table('attached_file')->where('information_commodity_id', $accounting_id)->delete();
}

function admin_permission()
{
    $status_permission = false;
    $user = Auth::user();
    if ($user->roles == "general_manager" || $user->roles == "business_manager" || $user->roles == "accounting_manager" || $user->roles == "accounting_expert") {
        $status_permission = true;
    }

    return $status_permission;
}



function delete_accounting($accounting_id)
{
    $accounting_data = DB::table('accounting')->whereId($accounting_id)->first('id');
    $attached_path = DB::table('attached_file')->where('information_commodity_id', $accounting_data->id)->get('path');
    foreach ($attached_path as $item) {
        Storage::delete($item->path);
    }
    DB::table('accounting')->whereId($accounting_id)->delete();
    DB::table('attached_file')->where('information_commodity_id', $accounting_data->id)->delete();
}


class SendNotification
{
    function send_notification($inquiry_id = null, $user_id, $type, $description, $extra_notes = null, $to_user_id = null)
    {
        DB::table('notifications')->insert([
            'inquiry_id' => $inquiry_id,
            'user_id' => $user_id,
            'to_user_id' => $to_user_id,
            'type' => $type,
            'description' => $description,
            'extra_notes' => $extra_notes,
        ]);
    }
}


class SendNotificationComment
{
    function send_notification_comment($inquiry_id, $user_id, $description, $extra_notes = null)
    {
        // $check_role = DB::table('users')->where('roles', $user_type)->get('id');
        // foreach ($check_role as $value) {
        $has_permission = DB::table('permission_inquiry')->where('user_id', $user_id)->where('inquiry_id', $inquiry_id)->exists();
        if ($has_permission) {
            DB::table('notifications')->insert([
                'inquiry_id' => $inquiry_id,
                'user_id' => $user_id,
                'description' => $description,
                'extra_notes' => $extra_notes,
            ]);
        }
        // }
    }
}


function create_commodity_inquiry($inquiry_id, $item_commodity)
{
    $commodity_id = DB::table('commodity')->insertGetId([
        'inquiry_id' => $inquiry_id,
        'persian_name' => $item_commodity['persian_name'],
        'english_name' => $item_commodity['english_name'],
        'brand' => $item_commodity['brand'],
        'tecnical_code' => $item_commodity['tecnical_code'],
        'type' => $item_commodity['type'],
        'accept_technical' => $item_commodity['accept_technical'],
        'description' => $item_commodity['description'],
    ]);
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

function check_inquiry_permission($inquiry_id)
{
    $status_permission = false;
    $user_id = Auth::user()->id;
    $ckeck_permission = DB::table("permission_inquiry")->where("inquiry_id", $inquiry_id)->where('user_id', $user_id)->exists();
    if ($ckeck_permission) {
        $status_permission = true;
    }

    return $status_permission;
}


function delete_proforma_invoice($inquiry_id)
{
    $check_has_data = DB::table('proforma_invoice')->where('inquiry_id', $inquiry_id)->exists();
    if ($check_has_data == true) {
        $get_data = DB::table('proforma_invoice')->where('inquiry_id', $inquiry_id)->get();
        foreach ($get_data as $value) {
            $proforma_invoice_ataached = DB::table('attached_file')->where('proforma_invoice_id', $value->id)->get();
            if (sizeof($proforma_invoice_ataached) > 0) {
                foreach ($proforma_invoice_ataached as $delete_path) {
                    Storage::delete($delete_path->path);
                }
            }
        }
    }
}
