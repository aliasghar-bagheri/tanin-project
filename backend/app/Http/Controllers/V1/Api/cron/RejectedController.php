<?php

namespace App\Http\Controllers\V1\Api\cron;

use App\Http\Controllers\Controller;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RejectedController extends Controller
{
    public function rejected()
    {
        $data = DB::table('reject_inquiry')
            ->join('inquiry', 'reject_inquiry.inquiry_id', 'inquiry.id')
            ->select([
                'inquiry.id',
                'inquery.status'
            ])
            ->where('reject_inquiry.type', 'under_review')
            ->whereDate('reject_inquiry.jected_date', Carbon::now()->format("Y-m-d"))
            ->get();
        foreach ($data as $item) {
            if ($item->status == "under_review") {
                DB::table('inquiry')->whereId($item->id)->updat([
                    'status' => 'rejected',
                ]);
            }
        }
        return response()->json([
            'data' => $data,
        ]);
    }
}
