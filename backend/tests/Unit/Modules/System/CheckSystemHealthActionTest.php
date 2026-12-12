<?php

declare(strict_types=1);

namespace Tests\Unit\Modules\System;

use App\Modules\System\Application\Actions\CheckSystemHealthAction;
use App\Modules\System\Domain\Contracts\HealthCheckerInterface;
use App\Modules\System\Domain\ValueObjects\HealthStatus;
use DateTimeImmutable;
use DateTimeZone;
use PHPUnit\Framework\TestCase;

final class CheckSystemHealthActionTest extends TestCase
{
    public function test_action_resolves_health_status_through_contract(): void
    {
        $checkedAt = new DateTimeImmutable('2026-01-01T00:00:00+00:00', new DateTimeZone('UTC'));

        $fakeChecker = new class($checkedAt) implements HealthCheckerInterface
        {
            public function __construct(private readonly DateTimeImmutable $checkedAt) {}

            public function check(): HealthStatus
            {
                return new HealthStatus(
                    status: 'ok',
                    service: 'Test Service',
                    environment: 'testing',
                    version: '1.0.0',
                    checkedAt: $this->checkedAt,
                );
            }
        };

        $action = new CheckSystemHealthAction($fakeChecker);
        $result = $action->execute();

        $this->assertSame('ok', $result->status);
        $this->assertSame('Test Service', $result->service);
        $this->assertSame('testing', $result->environment);
        $this->assertSame('1.0.0', $result->version);
        $this->assertSame($checkedAt, $result->checkedAt);
    }
}
