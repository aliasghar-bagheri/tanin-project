<?php

namespace App\Http\Controllers\V1\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\Validator;
use Morilog\Jalali\Jalalian;
use SystemLog;

class AuthController extends Controller
{
    protected $system_log;
    public function __construct(SystemLog $system_log)
    {
        $this->system_log = $system_log;
    }
    public function login(Request $request)
    {
        $validate = Validator::make($request->all(),[
            'email'=>'required|exists:users,email',
            'password'=>'required'
        ]);
        if ($validate->fails()) {
            return response()->json([
                'status' => 401,
                'message' => $validate->errors(),
            ], 401);
        }
        $credentials = $request->only('email', 'password');
        if (!$token = JWTAuth::attempt($credentials)) {
            return response()->json([
                'status' => 401,
                'message' => 'رمزعبور اشتباه است.',
            ], 401);
        }

        $user = Auth::user();
        $user->profile = env('APP_URl')."$user->profile";

        $cookie = cookie('token', $token, 1000, '/', 'localhost', false, false, false, 'Lax');

         //MARK:-> save login time
        $type = "ورود به سیستم";
        $description = null;
        $this->system_log->system_log($type, $description);
         //MARK:-> end save login time
        return response()->json([
            'status' => 200,
            'message' => "شما باموفقیت وارد شدید.",
            'user' => $user,
            // 'authorisation' => [
            //     'token' => $token,
            //     'type' => 'bearer',
            // ]
        ], 200)->withCookie($cookie);
    }

    public function logout()
    {
        if (Auth::check() == false) {
            return response()->json(['error' => 'باید به سیستم وارد شوید.'], 401);
        }
        JWTAuth::invalidate(JWTAuth::getToken());

        // $accessCookie = Cookie::forget('access_token');
        // $refreshCookie = Cookie::forget('refresh_token');
        // $cookie = cookie('token', '', -1, '/', 'tanin.flyapdev.ir', true, true, false, 'Strict');
        //MARK:-> save logout time
        $type = "خروج از سیستم";
        $description = null;
        $this->system_log->system_log($type, $description);
        //MARK:-> end save logout time
        return response()->json(['message' => 'شما با موفقیت خارج شدید.'])
            ->withoutCookie('token');
            // ->withCookie($accessCookie)
            // ->withCookie($refreshCookie);
    }

    public function refreshToken(Request $request)
    {
        try {
            $newAccessToken = JWTAuth::refresh(JWTAuth::getToken());


            $accessCookie = Cookie::make('access_token', $newAccessToken, 15, '/', null, true, true, false, 'Strict');

            return response()->json(['message' => 'Token refreshed'])
                ->withCookie($accessCookie);
        } catch (\Tymon\JWTAuth\Exceptions\TokenInvalidException $e) {
            return response()->json(['error' => 'Invalid refresh token'], 401);
        }
    }
}
