<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use App\Models\Tax;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TaxController extends Controller
{
    /**
     * Get current tax amount
     */
    public function index()
    {
        try {
            $tax = Tax::first();
            
            return response()->json([
                'status' => 200,
                'message' => 'مقدار مالیات با موفقیت دریافت گردید.',
                'tax' => [
                    'id' => $tax->id,
                    'amount' => $tax->amount,
                    'created_at' => $tax->created_at,
                    'updated_at' => $tax->updated_at,
                ],
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'خطا در دریافت مقدار مالیات.',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Update tax amount
     */
    public function update(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'amount' => 'required|numeric|min:0|max:100',
            ], [
                'amount.required' => 'مقدار مالیات الزامی است.',
                'amount.numeric' => 'مقدار مالیات باید عدد باشد.',
                'amount.min' => 'مقدار مالیات نمی‌تواند کمتر از 0 باشد.',
                'amount.max' => 'مقدار مالیات نمی‌تواند بیشتر از 100 باشد.',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'status' => 422,
                    'message' => 'خطا در اعتبارسنجی داده‌ها.',
                    'errors' => $validator->errors(),
                ], 422);
            }

            $tax = Tax::updateTax($request->amount);
            
            return response()->json([
                'status' => 200,
                'message' => 'مقدار مالیات با موفقیت بروزرسانی گردید.',
                'tax' => [
                    'id' => $tax->id,
                    'amount' => $tax->amount,
                    'created_at' => $tax->created_at,
                    'updated_at' => $tax->updated_at,
                ],
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'خطا در بروزرسانی مقدار مالیات.',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}
