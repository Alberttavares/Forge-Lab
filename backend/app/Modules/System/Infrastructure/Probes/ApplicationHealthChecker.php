<?php

declare(strict_types=1);

namespace App\Modules\System\Infrastructure\Probes;

use App\Modules\System\Domain\Contracts\HealthCheckerInterface;
use App\Modules\System\Domain\ValueObjects\HealthStatus;
use DateTimeImmutable;
use DateTimeZone;

final class ApplicationHealthChecker implements HealthCheckerInterface
{
    public function check(): HealthStatus
    {
        return new HealthStatus(
            status: 'ok',
            service: (string) config('app.name', 'Laravel'),
            environment: (string) config('app.env', 'production'),
            version: (string) config('app.version', '1.0.0'),
            checkedAt: new DateTimeImmutable('now', new DateTimeZone('UTC')),
        );
    }
}
