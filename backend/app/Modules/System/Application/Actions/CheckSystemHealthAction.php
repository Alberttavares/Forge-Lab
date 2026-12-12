<?php

declare(strict_types=1);

namespace App\Modules\System\Application\Actions;

use App\Modules\System\Domain\Contracts\HealthCheckerInterface;
use App\Modules\System\Domain\ValueObjects\HealthStatus;

final readonly class CheckSystemHealthAction
{
    public function __construct(
        private HealthCheckerInterface $healthChecker,
    ) {}

    public function execute(): HealthStatus
    {
        return $this->healthChecker->check();
    }
}
