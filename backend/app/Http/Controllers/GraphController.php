<?php

namespace App\Http\Controllers;

use App\Models\Inquiry; // Fixed typo from "Inquriy"
use Illuminate\Support\Facades\DB;
use App\Models\SystemLog;
use Illuminate\Http\Request;
use App\Models\Commodity;
use App\Models\Company;

class GraphController extends Controller
{


    // list of users , which register inquiry.
    public function listData(Request $request)
    {
        if ($request->step == 'user') {
            // Get distinct users who have registered an inquiry (inquiry_number is not null)
            $data = SystemLog::whereNotNull('inquiry_number')
                ->select('user_id', 'user_name')
                ->distinct()
                ->get();
        } else {
            $data = Commodity::select('tecnical_code')
                ->distinct()
                ->get();
        }


        return response()->json($data);
    }



    // Filter API for inquiries monthly count with status breakdown
    public function inquiryMonthlyStatusReport(Request $request)
    {

        $currentDate = now();

        if ($request->filled('start_date') && $request->start_date > $currentDate->toDateString()) {
            return response()->json([
                [
                    'month' => $request->start_date,
                    'month_name' => $currentDate->format('F'),
                    'year' => $currentDate->year,
                    'month_number' => $currentDate->month,
                    'total_inquiries' => 0,
                    'status_breakdown' => [
                        'under_review' => 0,
                        'rejected' => 0,
                        'confirmed' => 0,
                        'purchased' => 0
                    ]
                ]
            ]);
        }

        // Start with all inquiries
        $query = Inquiry::query();

        // Filter by company_id
        if ($request->filled('company_id')) {
            $query->where('company_id', $request->company_id);
        }

        // Filter by brand (from commodity table)
        if ($request->filled('brand')) {
            $query->whereHas('commodities', function ($q) use ($request) {
                $q->where('brand', 'like', '%' . $request->brand . '%');
            });
        }

        // Filter by technical_code (from commodity table)
        if ($request->filled('technical_code')) {
            $query->whereHas('commodities', function ($q) use ($request) {
                $q->where('tecnical_code', 'like', '%' . $request->technical_code . '%');
            });
        }

        // Filter by user_id (from system_logs table)
        if ($request->filled('user_id')) {
            // Get inquiry numbers from system_logs for this user_id
            $inquiryNumbers = SystemLog::where('user_id', $request->user_id)
                ->whereNotNull('inquiry_number')
                ->pluck('inquiry_number')
                ->unique();

            if ($inquiryNumbers->isNotEmpty()) {
                $query->whereIn('number', $inquiryNumbers);
            } else {
                // If no inquiry numbers found for this user, return empty result
                $query->whereRaw('1 = 0');
            }
        }

        // Filter by category_id if provided
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        // Filter by date range if provided
        if ($request->filled('start_date') && $request->filled('end_date')) {
            $query->whereBetween('created_at', [$request->start_date, $request->end_date]);
        }

        // Group by month-year and status, then count
        $monthlyStatusCounts = $query->select(
            DB::raw('DATE_FORMAT(created_at, "%Y-%m") as month'),
            DB::raw('MONTHNAME(created_at) as month_name'),
            DB::raw('YEAR(created_at) as year'),
            DB::raw('MONTH(created_at) as month_number'),
            'status',
            DB::raw('count(*) as total')
        )
            ->groupBy('month', 'month_name', 'year', 'month_number', 'status')
            ->orderBy('year', 'desc')
            ->orderBy('month_number', 'desc')
            ->orderBy('status')
            ->get();

        // Transform the data to group by month with status breakdown
        $result = [];
        foreach ($monthlyStatusCounts as $item) {
            $monthKey = $item->month;

            // Initialize month entry if not exists
            if (!isset($result[$monthKey])) {
                $result[$monthKey] = [
                    'month' => $item->month,
                    'month_name' => $item->month_name,
                    'year' => $item->year,
                    'month_number' => $item->month_number,
                    'total_inquiries' => 0,
                    'status_breakdown' => [
                        'under_review' => 0,
                        'rejected' => 0,
                        'confirmed' => 0,
                        'purchased' => 0
                    ]
                ];
            }

            // Add status count and update total
            $result[$monthKey]['status_breakdown'][$item->status] = $item->total;
            $result[$monthKey]['total_inquiries'] += $item->total;
        }

        // Convert to array values and maintain the sorting
        $finalResult = array_values($result);

        // Sort by year and month_number in descending order
        usort($finalResult, function ($a, $b) {
            if ($a['year'] == $b['year']) {
                return $b['month_number'] - $a['month_number'];
            }
            return $b['year'] - $a['year'];
        });

        return response()->json($finalResult);
    }
}
