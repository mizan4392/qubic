import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class HealthService {
  private readonly startedAt = Date.now()

  constructor(private readonly config: ConfigService) {}

  getUptimeSeconds(): number {
    return Math.floor((Date.now() - this.startedAt) / 1000)
  }

  getTimestamp(): string {
    return new Date().toISOString()
  }

  getNodeEnv(): string {
    return this.config.get<string>('app.nodeEnv', 'development')
  }
}
