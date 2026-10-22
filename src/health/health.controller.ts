import { Controller, Get } from '@nestjs/common'
import { HealthService } from './health.service'
import type { HealthResponse } from './health.types'

@Controller('health')
export class HealthController {
  constructor(private readonly health: HealthService) {}

  @Get()
  check(): HealthResponse {
    return {
      status: 'ok',
      uptime: this.health.getUptimeSeconds(),
      timestamp: this.health.getTimestamp(),
    }
  }
}
