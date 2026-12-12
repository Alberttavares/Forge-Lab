<?php

declare(strict_types=1);

namespace App\Modules\System\Infrastructure\Providers;

use App\Modules\System\Domain\Contracts\HealthCheckerInterface;
use App\Modules\System\Infrastructure\Probes\ApplicationHealthChecker;
use Illuminate\Support\ServiceProvider;

final class SystemServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(HealthCheckerInterface::class, ApplicationHealthChecker::class);
    }
}
