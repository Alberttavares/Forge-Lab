# Backend (Laravel REST API)

Modular monolith Laravel 12 backend structured into `app/Modules/` and `app/Shared/`.

## Requirements

- PHP `^8.2` (verified on PHP `8.2.23`)
- Composer `2.x`

## Setup

```bash
composer install
cp .env.example .env
php artisan key:generate
```

Configure `FRONTEND_URL` and `CORS_ALLOWED_ORIGINS` in `.env` (defaults to `http://localhost:3000` for local development).

## Commands

```bash
# Start local API server on http://127.0.0.1:8000
php artisan serve

# Run unit and feature tests
composer test

# Check formatting (Laravel Pint)
composer lint:check

# Fix formatting
composer lint

# Run static analysis (PHPStan + Larastan level 6)
composer analyse
```

## Technical Health Check

- Endpoint: `GET /api/v1/health`
- Controller: `App\Modules\System\Presentation\Http\Controllers\HealthCheckController`
- Service Container binding: `App\Modules\System\Infrastructure\Providers\SystemServiceProvider`
