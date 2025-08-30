<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Morilog\Jalali\Jalalian;

class TallyController extends Controller
{
    public function tally(Request $request)
    {
        $validate = Validator::make(['date' => $request->date], [
            'date' => "nullable"
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }

        $date = $request->date ?? null;
        if ($date != null) {
            $month = Jalalian::fromFormat('Y-m-d', $date)->getMonth();
            $year = Jalalian::fromFormat('Y-m-d', $date)->getYear();
            $date = $year . "-" . $month;
        }else{
            $date = Jalalian::now()->getYear() . "-" . Jalalian::now()->getMonth();
        }
        $data = DB::table('inquiry')->where("create_date", "LIKE", "%$date%")
            ->select([
                DB::raw("SUM(CASE WHEN status = 'under_review' THEN 1 ELSE 0 END) as under_review"),
                DB::raw("SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected"),
                DB::raw("SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) as confirmed"),
                DB::raw("SUM(CASE WHEN status = 'purchased' THEN 1 ELSE 0 END) as purchased"),
                DB::raw("COUNT(status) as all_inquiries"),
            ])
            ->get();
        return $data;
    }
}
