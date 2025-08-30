<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Brand;
use App\Http\Requests\CreateBrandRequest;
use App\Http\Requests\updateDataRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\JsonResponse;
class BrandController extends Controller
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
    $query = Brand::query();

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
    $brands = $query->orderBy('created_at', 'desc')
        ->skip($offset)
        ->take($perPage)
        ->get();

    return response()->json([
        'message' => 'لیست برندهای استعلام',
        'brands' => $brands,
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
    public function store(CreateBrandRequest $request){
              $user = Auth::user();
        if ( $user->roles == 'business_expert' || $user->roles == 'accounting_expert') {
            return response()->json([
                "status" => 403,
                "message" => "شما به این قسمت دسترسی ندارید",
            ], 403);
        }
        $validate = $request->validated();
        $brand = Brand::create($validate);

        return response()->json([
            "status" => 200,
            "brand" => $brand,
            "message" => "برند با موفقیت اضافه شد",
        ], 200);
    } 




    public function update(updateDataRequest $request,$id){
        $user = Auth::user();
        if ($user->roles == 'inquiry_expert' || $user->roles == 'business_expert' || $user->roles == 'accounting_expert') {
            return response()->json([
                "status" => 403,
                "message" => "شما به این قسمت دسترسی ندارید",
            ], 403);
        }
        $brand = Brand::findOrFail($id);
        // Validate the request data
        $validate = $request->validated();
        
        // Toggle status: if active, set to deactive; if deactive, set to active
        $brand->status = $brand->status === 'active' ? 'deactive' : 'active';
        $brand->update($validate);
        $brand->save();

        return response()->json([
            "status" => 200,
            "message" => "برند با موفقیت ویرایش شد",
            "category" => $brand
        ]);
    }


    public function destroy($id){
          $user = Auth::user();
        if ($user->roles == 'inquiry_expert' || $user->roles == 'business_expert' || $user->roles == 'accounting_expert') {
            return response()->json([
                "status" => 403,
                "message" => "شما به این قسمت دسترسی ندارید",
            ], 403);
             }
             $brand = Brand::findOrFail($id);
             $brand->delete();
             return response()->json([
                "status" => 200,
                "message" => "برند با موفقیت حذف شد"
             ]);
            }
    
}
