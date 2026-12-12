<?php

declare(strict_types=1);

namespace App\Modules\System\Domain\ValueObjects;

use DateTimeImmutable;

final readonly class HealthStatus
{
    public function __construct(
        public string $status,
        public string $service,
        public string $environment,
        public string $version,
        public DateTimeImmutable $checkedAt,
    ) {}
}
