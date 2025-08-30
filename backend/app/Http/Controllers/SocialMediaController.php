<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\SocialMediaRequest;
use App\Models\SocialMedia;
use Illuminate\Http\JsonResponse;
use  app\Models\SystemLog;
use Illuminate\Support\Facades\Auth;
class SocialMediaController extends Controller
{
    /**
     * Store a newly created social media.
     */
    public function store(SocialMediaRequest $request): JsonResponse
    {
        $user= Auth::user();
        $socialMedia = SocialMedia::create($request->validated());
        
          // Log the message deletion
          $systemLog = new SystemLog();
          $systemLog->user_id = $user->id;
          $systemLog->description = 'شبکه اجتماعی جدید ایجاد شد';
          $systemLog->type = 'create social media';
          $systemLog->save();

        return response()->json([
            'message' => 'شبکه اجتماعی جدید ایجاد شد',
            'data' => $socialMedia
        ], 201);
    }

    /**
     * Display social media for a specific company.
     */
    public function show(int $companyId): JsonResponse
    {
        $socialMedia = SocialMedia::where('company_id', $companyId)->get();
        
        return response()->json([
            'data' => $socialMedia
        ]);
    }

    /**
     * Update the specified social media.
     */
    public function update(SocialMediaRequest $request, SocialMedia $socialMedia): JsonResponse
    {
        $socialMedia->update($request->validated());

        $user= Auth::user();
          // Log the message deletion
          $systemLog = new SystemLog();
          $systemLog->user_id = $user->id;
          $systemLog->description = 'شبکه اجتماعی اپدیت  شد';
          $systemLog->type = 'update social media';
          $systemLog->save();

        return response()->json([
            'message' => 'شبکه اجتماعی با موفقیت به روز شد',
            'data' => $socialMedia
        ]);
    }

    /**
     * Remove the specified social media.
     */
    public function destroy(SocialMedia $socialMedia): JsonResponse
    {
        $socialMedia->delete();
        $user= Auth::user();

          // Log the message deletion
          $systemLog = new SystemLog();
          $systemLog->user_id = $user->id;
          $systemLog->description = 'شبکه اجتماعی پاک شد';
          $systemLog->type = 'delete social media';
          $systemLog->save();

        return response()->json([
            'message' => 'شبکه اجتماعی با موفقیت حذف شد'
        ]);
    }
} 