<?php

declare(strict_types=1);

use App\Shared\Presentation\Http\Responses\ApiResponse;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        apiPrefix: 'api',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // HandleCors runs automatically in Laravel's global middleware stack using config/cors.php.
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(function (Request $request, Throwable $e): bool {
            return $request->is('api/*') || $request->expectsJson();
        });

        $exceptions->render(function (ValidationException $e, Request $request) {
            if (! ($request->is('api/*') || $request->expectsJson())) {
                return null;
            }

            /** @var array<string, array<int, string>> $errors */
            $errors = $e->errors();

            return ApiResponse::error(
                message: $e->getMessage() ?: 'The given data was invalid.',
                status: $e->status,
                code: 'VALIDATION_ERROR',
                errors: $errors,
            );
        });

        $exceptions->render(function (AuthenticationException $e, Request $request) {
            if (! ($request->is('api/*') || $request->expectsJson())) {
                return null;
            }

            return ApiResponse::error(
                message: 'Unauthenticated.',
                status: 401,
                code: 'UNAUTHENTICATED',
            );
        });

        $exceptions->render(function (AuthorizationException|AccessDeniedHttpException $e, Request $request) {
            if (! ($request->is('api/*') || $request->expectsJson())) {
                return null;
            }

            return ApiResponse::error(
                message: 'This action is unauthorized.',
                status: 403,
                code: 'FORBIDDEN',
            );
        });

        $exceptions->render(function (ModelNotFoundException|NotFoundHttpException $e, Request $request) {
            if (! ($request->is('api/*') || $request->expectsJson())) {
                return null;
            }

            return ApiResponse::error(
                message: 'Resource not found.',
                status: 404,
                code: 'NOT_FOUND',
            );
        });

        $exceptions->render(function (HttpExceptionInterface $e, Request $request) {
            if (! ($request->is('api/*') || $request->expectsJson())) {
                return null;
            }

            $status = $e->getStatusCode();
            $message = $status >= 500 && ! config('app.debug')
                ? 'An internal server error occurred.'
                : ($e->getMessage() ?: 'HTTP error.');

            return ApiResponse::error(
                message: $message,
                status: $status,
                code: 'HTTP_ERROR',
            );
        });

        $exceptions->render(function (Throwable $e, Request $request) {
            if (! ($request->is('api/*') || $request->expectsJson())) {
                return null;
            }

            Log::error('Unhandled API exception', [
                'exception' => $e::class,
                'message' => $e->getMessage(),
                'method' => $request->getMethod(),
                'path' => $request->path(),
            ]);

            $message = config('app.debug')
                ? $e->getMessage()
                : 'An unexpected internal error occurred.';

            return ApiResponse::error(
                message: $message,
                status: 500,
                code: 'INTERNAL_SERVER_ERROR',
            );
        });
    })->create();
