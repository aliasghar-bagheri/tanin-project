<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\Response;

class CheckRoles
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $check_role = Auth::user();
        if ($check_role->roles == "general_manager" || $check_role->roles == "business_manager" || $check_role->roles == "inquiry_expert" || $check_role->roles == "accounting_manager") {
            return $next($request);
        } else {
            return response()->json([
                "status" => 403,
                "message" => "شما به این قسمت دسترسی ندارید",
            ], 403);
        }
    }
}
