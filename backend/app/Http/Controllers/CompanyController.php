<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCompanyRequest;
use App\Http\Resources\CompanyResource;
use App\Http\Requests\UpdateCompanyRequest;
use App\Models\Company;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use SystemLog;

class CompanyController extends Controller
{

    protected $system_log;
    public function __construct(SystemLog $system_log)
    {
        $this->system_log = $system_log;
    }
 
    /**
     * Display a listing of the companies.
     */
    public function index(Request $request): JsonResponse
    {
        // Get the 'per_page' query parameter or default to 10 if not provided
        $perPage = $request->query('per_page', 10);
        
        // Get the requested page number
        $page = $request->query('page', 1);

        // Start a query on the Company model
        $query = Company::query();

        // Get the 'search' query parameter
        $search = $request->query('search', '');

        // Modify the query to filter by company name if a search term is provided
        if (!empty($search)) {
            $query->where('name', 'LIKE', "%$search%");
        }

        
        // Get the 'type' query parameter
        $type = $request->query('type', '');

        // Filter by type if provided
        if (!empty($type) && in_array($type, ['customer', 'supplier'])) {
            $query->where('type', $type);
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
        $companies = $query->withCount('inquiries')
            ->skip($offset)
            ->take($perPage)
            ->get();

        // Transform companies to add full image URL
        $companiesWithImageUrl = CompanyResource::collection($companies);

        return response()->json([
            'message' => 'لیست کمپانی ها ',
            'companies' => $companiesWithImageUrl,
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

    
    
    /**
     * 
     * Store a newly created company in storage.
     */
    public function store(StoreCompanyRequest $request): JsonResponse
    {   
        $data = $request->validated();
        
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('companies', 'public');
            $data['image'] = $imagePath;
        }

        $company = Company::create($data);

        // MARK:-> save Log System
        $creator_name = Auth::user()->name;
        $type = "ثبت کمپانی $request->name";
        $description = "کمپانی $request->name توسط $creator_name ثبت گردید.";
        $this->system_log->system_log($type, $description);
        // MARK:-> end save Log System
        
        return response()->json([
            'message' => 'کمپانی جدید ایجاد شد',
            'company' => new CompanyResource($company),
        ], 201);
    }

    public function show(Company $company): JsonResponse
    {
        return response()->json([
            'message' => 'اطلاعات کمپانی',
            'company' => new CompanyResource($company),
        ]);
    }

    /**
     * Update the specified company in storage.
     */
    public function companyUpdate(UpdateCompanyRequest $request, Company $company): JsonResponse
    {
        $data = $request->validated();
        
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($company->image) {
                Storage::disk('public')->delete($company->image);
            }
            
            $imagePath = $request->file('image')->store('companies', 'public');
            $data['image'] = $imagePath;
        }
        $company->update($data);
        
        
        // MARK:-> save Log System
        $creator_name = Auth::user()->name;
        $type = "بروزرسانی کمپانی $request->name";
        $description = "کمپانی $request->name توسط $creator_name بروزرسانی گردید.";
        $this->system_log->system_log($type, $description);
        // MARK:-> end save Log System

        return response()->json([
            'message' => 'کمپانی با موفقیت به روز شد',
            'company' => new CompanyResource($company),
        ]);
    }

    public function destroy(Company $company): JsonResponse
    {
        // Delete the company image from storage if it exists
        if ($company->image) {
            Storage::disk('public')->delete($company->image);
        }

        
        // MARK:-> save Log System
        $creator_name = Auth::user()->name;
        $type = "ثبت کمپانی $company->name";
        $description = "کمپانی $company->name توسط $creator_name ثبت گردید.";
        $this->system_log->system_log($type, $description);
        // MARK:-> end save Log System

        // Delete the company record from database
        $company->delete();

        return response()->json([
            'message' => 'کمپانی با موفقیت حذف شد',
        ], 200);
    }
} 