<?php

namespace App\Http\Controllers\v1\Api;

use App\Http\Controllers\Controller;
use App\Models\ProformaInvoice;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Morilog\Jalali\Jalalian;
use App\Http\Requests\UpdatePerformaInvoiceRequest;
use App\Models\Company;
use App\Models\Inquiry;
use SystemLog;

class ProformaInvoiceController extends Controller
{
    protected $system_log;
    public function __construct(SystemLog $system_log)
    {
        $this->system_log = $system_log;
    }

 public function index(Request $request, $inquiry_id)
 {
    $all_performa= collect();
    $proforma_invoice = ProformaInvoice::where('inquiry_id', $inquiry_id)->get();
    $inquiry = Inquiry::where('id', $inquiry_id)->first();
    $company = Company::where('id', $inquiry->company_id)->first();
    foreach($proforma_invoice as $proforma){
        $final_proforma_invoice = $this->calculate_proforma_invoice($proforma);
        $all_performa->add($final_proforma_invoice);
    }


    return response()->json([
        'status' => 200,
        'message' => 'پیش فاکتور با موفقیت دریافت گردید.',
        'company' => $company,
        'inquiry_number' => $inquiry->number,
        'inquiry_id' => $inquiry->id,
        'all_performa_invoice' => $all_performa,
    ], 200);

 }
 

public function update(UpdatePerformaInvoiceRequest $request , $id)
{
    
    $data = $request->validated();
    $proforma_invoice = ProformaInvoice::where('id', $id)->first();
    if (!$proforma_invoice) {
        return response()->json([
            'status' => 404,
            'message' => 'پیش فاکتور یافت نشد.',
        ], 404);
    }
    $proforma_invoice->update($data);
    return response()->json([
        'status' => 200,
        'message' => 'پیش فاکتور با موفقیت بروزرسانی گردید.',
        'proforma_invoice' => $proforma_invoice,
    ], 200);
}
private function calculate_proforma_invoice($proforma_invoice)
{
    $total_amount = $proforma_invoice->amount * $proforma_invoice->count;
    $after_discount_amount = $total_amount - $proforma_invoice->discount_amount;
    $tax = $after_discount_amount * $proforma_invoice->tax;
    $final_amount = $after_discount_amount + $tax;
    $proforma_invoice->total_amount = $total_amount;
    $proforma_invoice->after_discount_amount = $after_discount_amount;
    $proforma_invoice->final_amount = $final_amount;
    $proforma_invoice['amount_of_tax'] = $tax;
    return $proforma_invoice;

}
}

