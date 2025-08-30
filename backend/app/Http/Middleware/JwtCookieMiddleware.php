<?php

namespace App\Http\Middleware;

use Closure;
use Exception;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Tymon\JWTAuth\Facades\JWTAuth;

class JwtCookieMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // if ($request->cookie('access_token')) {
        //     $request->headers->set('Authorization', 'Bearer ' . $request->cookie('access_token'));
        // }
        // if ($request->hasCookie('token')) {
        //     $token = $request->cookie('token');
        //     $request->headers->set('Authorization', 'Bearer ' . $token);
        // }

        if (!$request->cookie('token')) {
            return response()->json(['message' => 'به سیستم وارد شوید.'], 401);
        }
    
        try {
            JWTAuth::setToken($request->cookie('token'))->authenticate();
        } catch (Exception $e) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        return $next($request);
    }
}
