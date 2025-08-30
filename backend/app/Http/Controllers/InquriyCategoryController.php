<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use App\Models\InquriyCategory;
use App\Http\Requests\updateDataRequest;
use App\Http\Requests\CreateInquiryCategoryRequest;
use App\Models\Inquiry;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class InquriyCategoryController extends Controller
{

    public function index(Request $request): JsonResponse
    {
        $user = Auth::user();

        if (in_array($user->roles, ['business_expert', 'accounting_expert'])) {
            return response()->json([
                "status" => 403,
                "message" => "شما به این قسمت دسترسی ندارید",
            ], 403);
        }

        // Parameters
        $perPage = (int) $request->query('per_page', 10);
        $page = (int) $request->query('page', 1);
        $search = $request->query('search', '');
        $status = $request->query('status', '');

        // Base query
        $query = InquriyCategory::query();

        // Apply status filter
        if (!empty($status) && in_array($status, ['active', 'deactive'])) {
            $query->where('status', $status);
        }

        // Apply search filter
        if (!empty($search)) {
            $query->where('name', 'LIKE', "%$search%");
        }

        // Total for pagination
        $total = $query->count();
        $totalPages = ceil($total / $perPage);
        $offset = ($page - 1) * $perPage;

        // Fetch paginated data
        $categories = $query->orderBy('created_at', 'desc')
            ->skip($offset)
            ->take($perPage)
            ->get();

        return response()->json([
            'message' => 'لیست دسته‌بندی‌های استعلام',
            'categories' => $categories,
            'pagination' => [
                'current_page' => $page,
                'per_page' => $perPage,
                'total' => $total,
                'total_pages' => $totalPages,
                'has_next_page' => $page < $totalPages,
                'has_previous_page' => $page > 1,
                'next_page' => $page < $totalPages ? $page + 1 : null,
                'previous_page' => $page > 1 ? $page - 1 : null,
            ]
        ], 200);
    }


    public function store(CreateInquiryCategoryRequest $request)
    {
        $user = Auth::user();
        if ($user->roles == 'inquiry_expert' || $user->roles == 'business_expert' || $user->roles == 'accounting_expert') {
            return response()->json([
                "status" => 403,
                "message" => "شما به این قسمت دسترسی ندارید",
            ], 403);
        }
        $validate = $request->validated();
        $category = InquriyCategory::create($validate);

        return response()->json([
            "status" => 200,
            "category" => $category,
            "message" => "دسته بندی با موفقیت اضافه شد",
        ], 200);
    }
    public function update(updateDataRequest $request, $id)
    {
        $user = Auth::user();
        if ($user->roles == 'inquiry_expert' || $user->roles == 'business_expert' || $user->roles == 'accounting_expert') {
            return response()->json([
                "status" => 403,
                "message" => "شما به این قسمت دسترسی ندارید",
            ], 403);
        }
        $category = InquriyCategory::findOrFail($id);
        $validate = $request->validated();
        // Toggle status: if active, set to deactive; if deactive, set to active
        $category->status = $category->status === 'active' ? 'deactive' : 'active';
        $category->update($validate);
        $category->save();

        return response()->json([
            "status" => 200,
            "message" => "دسته بندی با موفقیت ویرایش شد",
            "category" => $category
        ]);
    }
    public function destroy($id)
    {
        $user = Auth::user();
        if ($user->roles == 'inquiry_expert' || $user->roles == 'business_expert' || $user->roles == 'accounting_expert') {
            return response()->json([
                "status" => 403,
                "message" => "شما به این قسمت دسترسی ندارید",
            ], 403);
        }
        $category = InquriyCategory::findOrFail($id);

        $inquiryCount = Inquiry::where("category_id", $id)->count();

        if ($inquiryCount > 0) {
            return response()->json([
                'status' => 400,
                'message' => "این دسته‌بندی در حال استفاده است و نمی‌توان آن را حذف کرد"
            ], 400);
        }

        $category->delete();
        return response()->json([
            "status" => 200,
            "message" => "دسته بندی با موفقیت حذف شد"
        ]);
    }
}
