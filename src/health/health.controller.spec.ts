import { Test, TestingModule } from '@nestjs/testing'
import { ConfigModule } from '@nestjs/config'
import { HealthController } from './health.controller'
import { HealthService } from './health.service'

describe('HealthController', () => {
  let controller: HealthController

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true })],
      controllers: [HealthController],
      providers: [HealthService],
    }).compile()

    controller = module.get(HealthController)
  })

  it('returns an ok health payload', () => {
    const result = controller.check()

    expect(result.status).toBe('ok')
    expect(typeof result.uptime).toBe('number')
    expect(result.uptime).toBeGreaterThanOrEqual(0)
    expect(result.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T/)
  })
})
