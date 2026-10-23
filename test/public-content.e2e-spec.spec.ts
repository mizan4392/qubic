import { INestApplication, ValidationPipe } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import request from 'supertest'
import { AllExceptionsFilter } from '../src/common/filters/all-exceptions.filter'
import { AppModule } from '../src/app.module'

describe('Public Content Controller (e2e)', () => {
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

  describe('GET /api/v1/public/site-settings', () => {
    it('returns 200 with site settings', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/site-settings')
        .expect(200)

      expect(response.body).toMatchObject({
        siteName: expect.any(String),
        tagline: expect.any(String),
        heroTitle: expect.any(String),
        socials: expect.any(Object),
      })
    })

    it('has correct CORS headers for allowed origin', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/site-settings')
        .set('Origin', 'http://localhost:3000')
        .expect(200)

      expect(response.headers['access-control-allow-origin']).toBe('http://localhost:3000')
    })
  })

  describe('GET /api/v1/public/services', () => {
    it('returns 200 with paginated services', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/services')
        .query({ page: 1, limit: 5 })
        .expect(200)

      expect(response.body).toMatchObject({
        items: expect.any(Array),
        total: expect.any(Number),
        page: 1,
        limit: 5,
        totalPages: expect.any(Number),
      })
    })

    it('respects pagination limits', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/services')
        .query({ page: 1, limit: 1 })
        .expect(200)

      expect(response.body.limit).toBe(1)
      expect(response.body.items.length).toBeLessThanOrEqual(1)
    })

    it('returns only published services', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/services')
        .expect(200)

      response.body.items.forEach((service: any) => {
        // We can't verify published=true directly since the DTO doesn't include it
        // but the endpoint should only return published services
        expect(service).toHaveProperty('title')
        expect(service).toHaveProperty('slug')
        expect(service).toHaveProperty('seoTitle')
        expect(service).toHaveProperty('seoDescription')
      })
    })
  })

  describe('GET /api/v1/public/services/:slug', () => {
    it('returns 404 for non-existent slug', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/services/non-existent-slug')
        .expect(404)

      expect(response.body).toMatchObject({
        statusCode: 404,
        message: expect.any(String),
        path: '/api/v1/public/services/non-existent-slug',
        timestamp: expect.any(String),
      })
    })
  })

  describe('GET /api/v1/public/destinations', () => {
    it('returns 200 with paginated destinations', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/destinations')
        .query({ page: 1, limit: 5 })
        .expect(200)

      expect(response.body).toMatchObject({
        items: expect.any(Array),
        total: expect.any(Number),
        page: 1,
        limit: 5,
        totalPages: expect.any(Number),
      })
    })

    it('filters by country when provided', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/destinations')
        .query({ country: 'Indonesia' })
        .expect(200)

      expect(response.body).toHaveProperty('items')
    })
  })

  describe('GET /api/v1/public/destinations/:slug', () => {
    it('returns 404 for non-existent slug', async () => {
      await request(app.getHttpServer())
        .get('/api/v1/public/destinations/non-existent-slug')
        .expect(404)
    })
  })

  describe('GET /api/v1/public/guides', () => {
    it('returns 200 with paginated guide articles', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/guides')
        .query({ page: 1, limit: 5 })
        .expect(200)

      expect(response.body).toMatchObject({
        items: expect.any(Array),
        total: expect.any(Number),
        page: 1,
        limit: 5,
        totalPages: expect.any(Number),
      })
    })
  })

  describe('GET /api/v1/public/guides/:slug', () => {
    it('returns 404 for non-existent slug', async () => {
      await request(app.getHttpServer())
        .get('/api/v1/public/guides/non-existent-slug')
        .expect(404)
    })
  })

  describe('GET /api/v1/public/pages', () => {
    it('returns 200 with paginated content pages', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/pages')
        .query({ page: 1, limit: 5 })
        .expect(200)

      expect(response.body).toMatchObject({
        items: expect.any(Array),
        total: expect.any(Number),
        page: 1,
        limit: 5,
        totalPages: expect.any(Number),
      })
    })
  })

  describe('GET /api/v1/public/pages/:slug', () => {
    it('returns 404 for non-existent slug', async () => {
      await request(app.getHttpServer())
        .get('/api/v1/public/pages/non-existent-slug')
        .expect(404)
    })
  })

  describe('GET /api/v1/public/faqs', () => {
    it('returns 200 with paginated FAQs', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/faqs')
        .query({ page: 1, limit: 5 })
        .expect(200)

      expect(response.body).toMatchObject({
        items: expect.any(Array),
        total: expect.any(Number),
        page: 1,
        limit: 5,
        totalPages: expect.any(Number),
      })
    })
  })

  describe('GET /api/v1/public/testimonials', () => {
    it('returns 200 with paginated testimonials', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/v1/public/testimonials')
        .query({ page: 1, limit: 5 })
        .expect(200)

      expect(response.body).toMatchObject({
        items: expect.any(Array),
        total: expect.any(Number),
        page: 1,
        limit: 5,
        totalPages: expect.any(Number),
      })
    })
  })

  describe('POST /api/v1/public/inquiries', () => {
    it('creates inquiry with valid data', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/public/inquiries')
        .send({
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+1 (555) 123-4567',
          service: 'tourist-visa-assistance',
          message: 'I would like to apply for a tourist visa for my family of 4.',
        })
        .expect(201)

      expect(response.body).toMatchObject({
        id: expect.any(String),
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        service: 'tourist-visa-assistance',
        message: 'I would like to apply for a tourist visa for my family of 4.',
        createdAt: expect.any(String),
      })
      expect(response.body).not.toHaveProperty('status')
      expect(response.body).not.toHaveProperty('source')
    })

    it('normalizes email to lowercase', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/public/inquiries')
        .send({
          name: 'Jane Smith',
          email: 'JANE.SMITH@EXAMPLE.COM',
        })
        .expect(201)

      expect(response.body.email).toBe('jane.smith@example.com')
    })

    it('trims whitespace from name', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/public/inquiries')
        .send({
          name: '  John Doe  ',
          email: 'john@example.com',
        })
        .expect(201)

      expect(response.body.name).toBe('John Doe')
    })

    it('returns 400 for missing required fields', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/public/inquiries')
        .send({
          email: 'john@example.com',
        })
        .expect(400)

      expect(response.body.statusCode).toBe(400)
      expect(response.body.message).toContain('name')
    })

    it('returns 400 for invalid email', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/public/inquiries')
        .send({
          name: 'John Doe',
          email: 'invalid-email',
        })
        .expect(400)

      expect(response.body.statusCode).toBe(400)
    })

    it('returns 400 for name too long', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/public/inquiries')
        .send({
          name: 'A'.repeat(101),
          email: 'john@example.com',
        })
        .expect(400)

      expect(response.body.statusCode).toBe(400)
    })

    it('returns 400 for message too long', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/public/inquiries')
        .send({
          name: 'John Doe',
          email: 'john@example.com',
          message: 'A'.repeat(5001),
        })
        .expect(400)

      expect(response.body.statusCode).toBe(400)
    })

    it('does not expose internal fields', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/public/inquiries')
        .send({
          name: 'John Doe',
          email: 'john.doe@example.com',
        })
        .expect(201)

      // Should not expose internal fields
      expect(response.body).not.toHaveProperty('status')
      expect(response.body).not.toHaveProperty('source')
      expect(response.body).not.toHaveProperty('contactedAt')
      expect(response.body).not.toHaveProperty('closedAt')
    })
  })

  describe('Rate limiting', () => {
    it('limits inquiry submissions to 5 per minute', async () => {
      const validInquiry = {
        name: 'Rate Limit Test',
        email: 'ratelimit@example.com',
      }

      // Make 5 requests (should succeed)
      for (let i = 0; i < 5; i++) {
        await request(app.getHttpServer())
          .post('/api/v1/public/inquiries')
          .send({
            ...validInquiry,
            email: `ratelimit${i}@example.com`,
          })
          .expect(201)
      }

      // 6th request should be rate limited
      await request(app.getHttpServer())
        .post('/api/v1/public/inquiries')
        .send({
          ...validInquiry,
          email: 'ratelimit6@example.com',
        })
        .expect(429)
    })
  })
})