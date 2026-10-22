import { INestApplication, ValidationPipe } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import request from 'supertest'
import { AllExceptionsFilter } from '../src/common/filters/all-exceptions.filter'
import { AppModule } from '../src/app.module'

// The API refuses to boot without an explicit CORS allowlist, so the suite
// supplies its own rather than depending on a local .env file.
process.env.CORS_ORIGINS = 'http://localhost:3000,http://localhost:3001'

/**
 * Exercises the HTTP surface of the real application through supertest.
 */
describe('App (e2e)', () => {
  let app: INestApplication

  beforeAll(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile()

    app = moduleRef.createNestApplication()
    app.setGlobalPrefix('api/v1')
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    )
    app.useGlobalFilters(new AllExceptionsFilter())
    await app.init()
  })

  afterAll(async () => {
    await app?.close()
  })

  describe('GET /api/v1/health', () => {
    it('returns 200 with a health payload', async () => {
      const response = await request(app.getHttpServer()).get('/api/v1/health')

      expect(response.status).toBe(200)
      expect(response.body).toMatchObject({
        status: 'ok',
      })
      expect(typeof response.body.uptime).toBe('number')
      expect(typeof response.body.timestamp).toBe('string')
    })
  })

  describe('GET /api/v1/health/unknown', () => {
    it('returns 404 in the standard error shape', async () => {
      const response = await request(app.getHttpServer()).get('/api/v1/health/does-not-exist')

      expect(response.status).toBe(404)
      expect(response.body).toMatchObject({
        statusCode: 404,
        message: expect.any(String),
        path: '/api/v1/health/does-not-exist',
        timestamp: expect.any(String),
      })
    })
  })
})
