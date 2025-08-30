<?php

// use App\Http\Controllers\UserController as ControllersUserController;

use App\Http\Controllers\CompanyController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\V1\Api\AccountingController;
use App\Http\Controllers\V1\Api\AnswerController;
use App\Http\Controllers\V1\Api\AuthController;
use App\Http\Controllers\V1\Api\cron\RejectedController;
use App\Http\Controllers\V1\Api\DashbordController;
use App\Http\Controllers\V1\Api\InqueryController;
use App\Http\Controllers\V1\Api\NotificationController;
use App\Http\Controllers\V1\Api\PermissionInquiryController;
use App\Http\Controllers\V1\Api\ProformaInvoiceController;
use App\Http\Controllers\V1\Api\SystemLogController;
use App\Http\Controllers\V1\Api\TallyController;
use App\Http\Controllers\V1\Api\TaxController;
use App\Http\Controllers\ProcessBuyController;
// use App\Http\Controllers\V1\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;



Route::post('login', [AuthController::class, 'login']);
Route::post('refresh', [AuthController::class, 'refreshToken']);
Route::middleware(['check_token', 'check_login'])->group(function () {

    Route::get('dashbord', [DashbordController::class, 'dashbord']);
    Route::get('hour_working/{id}', [DashbordController::class, 'hour_working']);

    Route::post('logout', [AuthController::class, 'logout']);
    Route::get('profile', [UserController::class, 'profile']);

    Route::resource('companies', App\Http\Controllers\CompanyController::class)->except(['update'])->middleware(['check_role']);
    Route::prefix('notification')->group(function () {
        Route::get('', [NotificationController::class, 'check_notification']);
        Route::post('seen', [NotificationController::class, 'seen']);
    });

    Route::prefix('history')->group(function(){
        Route::get('/',[SystemLogController::class,'index']);
        Route::get('inquiry/{inquiry_number}',[SystemLogController::class,'inquiry_history']);
    });


    Route::prefix('inquery')->group(function () {
        Route::get('/', [InqueryController::class, 'index']);
        Route::get('/create', [InqueryController::class, 'create'])->middleware(['check_role']);
        Route::post('/', [InqueryController::class, 'store'])->middleware(['check_role']);
        Route::get('/edit/{id}', [InqueryController::class, 'edit']);
        Route::post('/update', [InqueryController::class, 'update']);
        Route::post('/update_inquiry_status', [InqueryController::class, 'update_inquiry_status']);
        Route::post('/delete', [InqueryController::class, 'delete']);
        Route::get('/profile/{id}', [InqueryController::class, 'profile']);
        Route::get('/count_commodity_inquiry/{id}', [InqueryController::class, 'count_commodity_inquiry']);
        Route::get('/company_inquery/{id}', [InqueryController::class, 'company_inquery']);
        Route::post('/delete_inquiry_file', [InqueryController::class, 'delete_inquiry_file']);
        Route::post('/delete_commodity_file', [InqueryController::class, 'delete_commodity_file']);



        // Proforma Invoice
        Route::get('/proforma_invoice/{id}', [ProformaInvoiceController::class, 'index']);
        Route::post('/proforma_invoice_update/{id}', [ProformaInvoiceController::class, 'update']);
        // permission inquery
        Route::post('/add_permission', [PermissionInquiryController::class, 'add_permission'])->middleware(['addinquirypermission']);
        Route::post('/update_permission', [PermissionInquiryController::class, 'update'])->middleware(['addinquirypermission']);
        Route::post('/delete_permission', [PermissionInquiryController::class, 'delete'])->middleware(['addinquirypermission']);

        // answer commodity
        Route::get('commodity_details/{id}', [AnswerController::class, 'commodity_details']);
        Route::post('/commodity_answer', [AnswerController::class, 'store']);
        Route::get('answer_update/{id}', [AnswerController::class, 'edit']);
        Route::post('answer_update', [AnswerController::class, 'update']);
        Route::post('answer_delete', [AnswerController::class, 'delete']);
        Route::get('download_attached', [AnswerController::class,'download_attached']);
        Route::post('delete_attached', [AnswerController::class,'delete_attached']);
        Route::post('approve_answer', [AnswerController::class, 'approve_answer']);

        // accounting routes
        Route::get('/accounting/{id}', [AccountingController::class, 'index']);
        Route::get('/accounting_create/{id}', [AccountingController::class, 'create']);
        Route::post('/accounting_store', [AccountingController::class, 'store']);
        Route::get('/accounting_edit/{id}', [AccountingController::class, 'edit']);
        Route::post('/accounting_update', [AccountingController::class, 'update']);
        Route::post('/accounting_delete', [AccountingController::class, 'delete']);

        Route::resource('/category', App\Http\Controllers\InquriyCategoryController::class)->except(['show']);
        Route::resource('/brand' ,App\Http\Controllers\BrandController::class)->except(['show']);
        Route::resource('/add_brands', App\Http\Controllers\InquiryBrandsController::class)->only(['show']);
    }); 
    
    Route::resource('companies', App\Http\Controllers\CompanyController::class);
    Route::post('companies/{company}/update', [App\Http\Controllers\CompanyController::class,'companyUpdate']);
    Route::resource('groups', App\Http\Controllers\GroupController::class);
    Route::resource('messages', App\Http\Controllers\MessageController::class);
    Route::get('list_chat', [App\Http\Controllers\MessageController::class, 'ListChat']);
    Route::delete('delete_chat/{id}', [App\Http\Controllers\MessageController::class, 'deleteChat']);
    Route::prefix('user_groups')->group(function () {
        Route::post('/add', [App\Http\Controllers\UserGroupController::class, 'addMembers']);
        Route::post('/remove', [App\Http\Controllers\UserGroupController::class, 'removeMember']);
        Route::post('/list', [App\Http\Controllers\UserGroupController::class, 'getGroupUsers']);
        // Route::post('/add_members', [App\Http\Controllers\UserGroupController::class, 'addMembers']);
        // Route::post('/remove_member', [App\Http\Controllers\UserGroupController::class, 'removeMember']);
        // Route::get('/get_group_users', [App\Http\Controllers\UserGroupController::class, 'getGroupUsers']);
    });
    Route::resource('social_media', App\Http\Controllers\SocialMediaController::class);
    Route::resource('comments', App\Http\Controllers\CommentController::class);

    // Tax routes
    Route::prefix('tax')->group(function () {
        Route::get('/', [TaxController::class, 'index']);
        Route::post('/update', [TaxController::class, 'update']);
    });

    // ProcessBuy routes
  Route::resource('process-buys', ProcessBuyController::class)->except(['update']);
  Route::post('process-buys/{id}/update', [ProcessBuyController::class, 'updateProcessBuy']);
  
  // ProcessBuy file management routes
  Route::delete('process-buys/{id}/delete-file/{filename}', [ProcessBuyController::class, 'deleteFile']);
  Route::get('process-buys/{id}/download-file/{filename}', [ProcessBuyController::class, 'downloadFile']);

    // Route::resource('users', UserController::class);
    Route::resource('users', UserController::class)->except(['update', 'store']);
    Route::post('users/{user}/update', [UserController::class, 'update_user']);
    Route::prefix('users')->group(function () {
        Route::post('store', [UserController::class, 'store']);
        Route::get('user_inquiry/{id}', [UserController::class, 'user_inquiry']);
        Route::post('update_my_info', [UserController::class, 'update_my_info']);
    });
});

Route::get('/graph',[App\Http\Controllers\GraphController::class,'inquiryMonthlyStatusReport']);
Route::get('/list_data', [App\Http\Controllers\GraphController::class, 'listData']);

// cron job route
Route::get('/rejected_inquiry', [RejectedController::class, 'rejected']);
