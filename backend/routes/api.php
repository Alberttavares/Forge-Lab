<?php

declare(strict_types=1);

use App\Modules\System\Presentation\Http\Controllers\HealthCheckController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    Route::get('/health', HealthCheckController::class)->name('api.v1.health');
});
