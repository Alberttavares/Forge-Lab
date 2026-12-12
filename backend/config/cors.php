<?php

$rawOrigins = env('CORS_ALLOWED_ORIGINS');

if ($rawOrigins === null || $rawOrigins === '') {
    $rawOrigins = env('APP_ENV', 'production') === 'production'
        ? ''
        : (string) env('FRONTEND_URL', 'http://localhost:3000');
}

$allowedOrigins = array_values(array_filter(array_map(
    static fn (string $origin): string => trim($origin),
    explode(',', (string) $rawOrigins)
)));

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | Allowed origins are strictly controlled via environment variables.
    | In production, CORS_ALLOWED_ORIGINS (or FRONTEND_URL) must be set
    | explicitly; no wildcard origins are enabled by default.
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],

    'allowed_origins' => $allowedOrigins,

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['Accept', 'Authorization', 'Content-Type', 'X-Requested-With'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => filter_var(env('CORS_SUPPORTS_CREDENTIALS', false), FILTER_VALIDATE_BOOL),

];
