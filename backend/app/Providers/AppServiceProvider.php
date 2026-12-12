<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use RuntimeException;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->validateCriticalEnvironment();
    }

    private function validateCriticalEnvironment(): void
    {
        if ($this->app->runningInConsole() || ! $this->app->isProduction()) {
            return;
        }

        if (empty(config('app.key'))) {
            throw new RuntimeException('Application configuration error: APP_KEY must be set in production.');
        }

        /** @var array<int, string> $allowedOrigins */
        $allowedOrigins = config('cors.allowed_origins', []);

        if ($allowedOrigins === []) {
            throw new RuntimeException(
                'Application configuration error: CORS_ALLOWED_ORIGINS or FRONTEND_URL must be configured in production.'
            );
        }
    }
}
