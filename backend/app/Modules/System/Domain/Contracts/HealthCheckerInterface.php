<?php

declare(strict_types=1);

namespace App\Modules\System\Domain\Contracts;

use App\Modules\System\Domain\ValueObjects\HealthStatus;

interface HealthCheckerInterface
{
    public function check(): HealthStatus;
}
