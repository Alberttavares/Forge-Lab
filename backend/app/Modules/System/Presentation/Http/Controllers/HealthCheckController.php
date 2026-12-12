<?php

declare(strict_types=1);

namespace App\Modules\System\Presentation\Http\Controllers;

use App\Modules\System\Application\Actions\CheckSystemHealthAction;
use App\Modules\System\Presentation\Http\Resources\HealthCheckResource;
use App\Shared\Presentation\Http\Responses\ApiResponse;
use Illuminate\Http\JsonResponse;

final class HealthCheckController
{
    public function __invoke(CheckSystemHealthAction $action): JsonResponse
    {
        $healthStatus = $action->execute();

        return ApiResponse::success(
            data: new HealthCheckResource($healthStatus),
            message: 'Service is healthy.',
        );
    }
}
