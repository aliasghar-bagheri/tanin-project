<?php

namespace App\Http\Controllers;

use App\Http\Requests\CreateInquiryBrandsRequest;
use App\Models\InquiryBrands;
use Illuminate\Http\Request;

class InquiryBrandsController extends Controller
{

    public function show($id){
        $brands = InquiryBrands::where('inquiry_id', $id)->get();
        if ($brands->isEmpty()) {
            return response()->json(['message' => 'No brands found for this inquiry'], 404);
        }

        return response()->json([
            'message' => 'Brands retrieved successfully',
            'data' => $brands,
        ], 200);
    }
}
