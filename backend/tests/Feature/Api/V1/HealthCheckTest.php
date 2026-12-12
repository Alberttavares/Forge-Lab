<?php

declare(strict_types=1);

namespace Tests\Feature\Api\V1;

use App\Modules\System\Domain\Contracts\HealthCheckerInterface;
use App\Modules\System\Domain\ValueObjects\HealthStatus;
use App\Modules\System\Infrastructure\Probes\ApplicationHealthChecker;
use DateTimeImmutable;
use DateTimeZone;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

final class HealthCheckTest extends TestCase
{
    public function test_health_endpoint_returns_standardized_success_payload(): void
    {
        $response = $this->getJson('/api/v1/health');

        $response->assertOk()
            ->assertJsonStructure([
                'success',
                'message',
                'data' => [
                    'status',
                    'service',
                    'environment',
                    'version',
                    'checked_at',
                ],
            ])
            ->assertJson([
                'success' => true,
                'message' => 'Service is healthy.',
                'data' => [
                    'status' => 'ok',
                ],
            ]);
    }

    public function test_service_container_resolves_health_checker_contract_and_allows_binding_override(): void
    {
        $resolved = $this->app->make(HealthCheckerInterface::class);
        $this->assertInstanceOf(ApplicationHealthChecker::class, $resolved);

        $customTimestamp = new DateTimeImmutable('2026-06-01T12:00:00+00:00', new DateTimeZone('UTC'));

        $this->app->instance(HealthCheckerInterface::class, new class($customTimestamp) implements HealthCheckerInterface
        {
            public function __construct(private readonly DateTimeImmutable $timestamp) {}

            public function check(): HealthStatus
            {
                return new HealthStatus(
                    status: 'ok',
                    service: 'Overridden Probe',
                    environment: 'testing',
                    version: '2.0.0',
                    checkedAt: $this->timestamp,
                );
            }
        });

        $response = $this->getJson('/api/v1/health');

        $response->assertOk()
            ->assertJson([
                'success' => true,
                'data' => [
                    'status' => 'ok',
                    'service' => 'Overridden Probe',
                    'version' => '2.0.0',
                    'checked_at' => '2026-06-01T12:00:00+00:00',
                ],
            ]);
    }

    public function test_cors_allows_configured_frontend_origin_and_blocks_unknown_origin(): void
    {
        config(['cors.allowed_origins' => ['http://localhost:3000']]);

        $allowedResponse = $this->withHeaders([
            'Origin' => 'http://localhost:3000',
        ])->getJson('/api/v1/health');

        $allowedResponse->assertOk()
            ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:3000');

        $singleOriginBlocked = $this->withHeaders([
            'Origin' => 'https://unauthorized.example.com',
        ])->getJson('/api/v1/health');

        $singleOriginBlocked->assertOk();
        $this->assertNotSame(
            'https://unauthorized.example.com',
            $singleOriginBlocked->headers->get('Access-Control-Allow-Origin')
        );

        config(['cors.allowed_origins' => ['http://localhost:3000', 'https://app.example.com']]);

        $multiOriginBlocked = $this->withHeaders([
            'Origin' => 'https://unauthorized.example.com',
        ])->getJson('/api/v1/health');

        $multiOriginBlocked->assertOk();
        $this->assertNull($multiOriginBlocked->headers->get('Access-Control-Allow-Origin'));
    }

    public function test_unknown_api_route_returns_standardized_not_found_json(): void
    {
        $response = $this->getJson('/api/v1/non-existent-endpoint');

        $response->assertNotFound()
            ->assertJson([
                'success' => false,
                'message' => 'Resource not found.',
                'code' => 'NOT_FOUND',
            ]);
    }

    public function test_api_validation_exception_returns_standardized_error_json(): void
    {
        Route::post('/api/v1/_internal-validation-check', function (Request $request) {
            $request->validate([
                'email' => ['required', 'email'],
            ]);

            return response()->json(['success' => true]);
        });

        $response = $this->postJson('/api/v1/_internal-validation-check', [
            'email' => 'not-an-email',
        ]);

        $response->assertUnprocessable()
            ->assertJsonStructure([
                'success',
                'message',
                'code',
                'errors' => ['email'],
            ])
            ->assertJson([
                'success' => false,
                'code' => 'VALIDATION_ERROR',
            ]);
    }
}
