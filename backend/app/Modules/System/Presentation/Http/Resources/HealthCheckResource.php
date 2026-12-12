<?php

declare(strict_types=1);

namespace App\Modules\System\Presentation\Http\Resources;

use App\Modules\System\Domain\ValueObjects\HealthStatus;
use DateTimeInterface;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @property HealthStatus $resource
 */
final class HealthCheckResource extends JsonResource
{
    /**
     * @return array<string, string>
     */
    public function toArray(Request $request): array
    {
        return [
            'status' => $this->resource->status,
            'service' => $this->resource->service,
            'environment' => $this->resource->environment,
            'version' => $this->resource->version,
            'checked_at' => $this->resource->checkedAt->format(DateTimeInterface::ATOM),
        ];
    }
}
