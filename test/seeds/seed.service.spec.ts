import { Test, TestingModule } from '@nestjs/testing'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { SeedService } from '../../src/database/seeds/seed.service'
import { AdminUser, AdminRole } from '../../src/entities/admin-user.entity'
import { Service } from '../../src/entities/service.entity'
import { Faq } from '../../src/entities/faq.entity'
import { Destination } from '../../src/entities/destination.entity'
import { GuideArticle } from '../../src/entities/guide-article.entity'
import { ContentPage } from '../../src/entities/content-page.entity'
import { Testimonial } from '../../src/entities/testimonial.entity'
import { SiteSettings } from '../../src/entities/site-settings.entity'
import { Inquiry } from '../../src/entities/inquiry.entity'
import * as bcrypt from 'bcrypt'
import { Repository } from 'typeorm'

describe('SeedService', () => {
  let module: TestingModule
  let seedService: SeedService

  beforeAll(async () => {
    // Set required env vars for testing
    process.env.SEED_ADMIN_EMAIL = 'test@example.com'
    process.env.SEED_ADMIN_PASSWORD = 'testpassword123'
    process.env.NODE_ENV = 'test'

    module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          ignoreEnvFile: true,
          load: [
            () => ({
              database: {
                type: 'postgres',
                host: process.env.DB_HOST ?? 'localhost',
                port: Number.parseInt(process.env.DB_PORT ?? '5432', 10),
                username: process.env.DB_USERNAME ?? 'postgres',
                password: process.env.DB_PASSWORD ?? 'postgres',
                database: process.env.DB_NAME ?? 'travel_api_test',
                entities: [
                  AdminUser,
                  Service,
                  Faq,
                  Destination,
                  GuideArticle,
                  ContentPage,
                  Testimonial,
                  SiteSettings,
                  Inquiry,
                ],
                synchronize: true,
                dropSchema: true,
                logging: false,
              },
            }),
          ],
        }),
        TypeOrmModule.forRootAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (config: ConfigService) => config.get('database')!,
        }),
        TypeOrmModule.forFeature([
          AdminUser,
          Service,
          Faq,
          Destination,
          GuideArticle,
          ContentPage,
          Testimonial,
          SiteSettings,
          Inquiry,
        ]),
      ],
      providers: [SeedService],
    }).compile()

    seedService = module.get<SeedService>(SeedService)
  })

  afterAll(async () => {
    await module.close()
  })

  describe('run', () => {
    it('should throw if SEED_ADMIN_EMAIL is missing', async () => {
      delete process.env.SEED_ADMIN_EMAIL

      await expect(seedService.run()).rejects.toThrow(
        'Missing required environment variables for seeding: SEED_ADMIN_EMAIL',
      )
    })

    it('should throw if SEED_ADMIN_PASSWORD is missing', async () => {
      delete process.env.SEED_ADMIN_PASSWORD

      await expect(seedService.run()).rejects.toThrow(
        'Missing required environment variables for seeding: SEED_ADMIN_PASSWORD',
      )
    })
  })

  describe('idempotency', () => {
    beforeEach(() => {
      process.env.SEED_ADMIN_EMAIL = 'test@example.com'
      process.env.SEED_ADMIN_PASSWORD = 'testpassword123'
      process.env.NODE_ENV = 'test'
    })

    it('should create admin user on first run', async () => {
      await seedService.run()

      const userRepo = module.get<Repository<AdminUser>>('AdminUserRepository')
      const user = await userRepo.findOne({
        where: { email: 'test@example.com' },
      })

      expect(user).toBeDefined()
      expect(user?.email).toBe('test@example.com')
      expect(user?.role).toBe(AdminRole.ADMIN)
      expect(user?.isActive).toBe(true)

      // Verify password was hashed
      const isValid = await bcrypt.compare('testpassword123', user!.passwordHash)
      expect(isValid).toBe(true)
    })

    it('should update admin user on second run', async () => {
      // First run
      await seedService.run()

      // Change password in env
      process.env.SEED_ADMIN_PASSWORD = 'newpassword456'

      // Second run
      await seedService.run()

      const userRepo = module.get<Repository<AdminUser>>('AdminUserRepository')
      const user = await userRepo.findOne({
        where: { email: 'test@example.com' },
      })

      expect(user).toBeDefined()

      // Verify password was updated
      const isValid = await bcrypt.compare('newpassword456', user!.passwordHash)
      expect(isValid).toBe(true)
    })

    it('should not create duplicate services on rerun', async () => {
      await seedService.run()
      await seedService.run()

      const serviceRepo = module.get<Repository<Service>>('ServiceRepository')
      const services = await serviceRepo.find()
      expect(services.length).toBe(4) // 4 services in seed data
    })

    it('should not create duplicate FAQs on rerun', async () => {
      await seedService.run()
      await seedService.run()

      const faqRepo = module.get<Repository<Faq>>('FaqRepository')
      const faqs = await faqRepo.find()
      expect(faqs.length).toBe(5) // 5 FAQs in seed data
    })

    it('should not create duplicate destinations on rerun', async () => {
      await seedService.run()
      await seedService.run()

      const destinationRepo = module.get<Repository<Destination>>('DestinationRepository')
      const destinations = await destinationRepo.find()
      expect(destinations.length).toBe(2) // 2 draft destinations
    })

    it('should not create duplicate testimonials on rerun', async () => {
      await seedService.run()
      await seedService.run()

      const testimonialRepo = module.get<Repository<Testimonial>>('TestimonialRepository')
      const testimonials = await testimonialRepo.find()
      expect(testimonials.length).toBe(5) // 3 published + 2 demo
    })

    it('should not create duplicate content pages on rerun', async () => {
      await seedService.run()
      await seedService.run()

      const pageRepo = module.get<Repository<ContentPage>>('ContentPageRepository')
      const pages = await pageRepo.find()
      expect(pages.length).toBe(4) // 2 published + 2 draft
    })

    it('should not create duplicate site settings on rerun', async () => {
      await seedService.run()
      await seedService.run()

      const settingsRepo = module.get<Repository<SiteSettings>>('SiteSettingsRepository')
      const settings = await settingsRepo.find()
      expect(settings.length).toBe(1) // Singleton
    })
  })

  describe('content validation', () => {
    beforeEach(() => {
      process.env.SEED_ADMIN_EMAIL = 'test@example.com'
      process.env.SEED_ADMIN_PASSWORD = 'testpassword123'
      process.env.NODE_ENV = 'test'
    })

    it('should create site settings with correct defaults', async () => {
      await seedService.run()

      const settingsRepo = module.get<Repository<SiteSettings>>('SiteSettingsRepository')
      const settings = await settingsRepo.findOne({})

      expect(settings).toBeDefined()
      expect(settings?.siteName).toBe('Qubic International Travel')
      expect(settings?.tagline).toBe('Your trusted travel partner')
      expect(settings?.heroTitle).toBe('Your World, Simplified.')
      expect(settings?.socials).toEqual({
        facebook: null,
        instagram: null,
        twitter: null,
        linkedin: null,
        whatsapp: null,
      })
    })

    it('should create published services with SEO fields', async () => {
      await seedService.run()

      const serviceRepo = module.get<Repository<Service>>('ServiceRepository')
      const services = await serviceRepo.find({
        where: { published: true },
      })

      expect(services.length).toBe(3)
      services.forEach((service: Service) => {
        expect(service.slug).toBeTruthy()
        expect(service.seoTitle).toBeTruthy()
        expect(service.seoDescription).toBeTruthy()
      })
    })

    it('should create published FAQs', async () => {
      await seedService.run()

      const faqRepo = module.get<Repository<Faq>>('FaqRepository')
      const faqs = await faqRepo.find({
        where: { published: true },
      })

      expect(faqs.length).toBe(5)
      faqs.forEach((faq: Faq) => {
        expect(faq.question).toBeTruthy()
        expect(faq.answer).toBeTruthy()
      })
    })

    it('should create draft destinations only', async () => {
      await seedService.run()

      const destinationRepo = module.get<Repository<Destination>>('DestinationRepository')
      const destinations = await destinationRepo.find()

      expect(destinations.length).toBe(2)
      destinations.forEach((dest: Destination) => {
        expect(dest.published).toBe(false)
        expect(dest.title).toMatch(/^DRAFT:/)
        expect(dest.slug).toMatch(/^draft-/)
      })
    })

    it('should create draft guide articles only', async () => {
      await seedService.run()

      const guideRepo = module.get<Repository<GuideArticle>>('GuideArticleRepository')
      const guides = await guideRepo.find()

      expect(guides.length).toBe(1)
      guides.forEach((guide: GuideArticle) => {
        expect(guide.published).toBe(false)
        expect(guide.title).toMatch(/^DRAFT:/)
        expect(guide.slug).toMatch(/^draft-/)
      })
    })

    it('should create content pages with published and draft', async () => {
      await seedService.run()

      const pageRepo = module.get<Repository<ContentPage>>('ContentPageRepository')
      const publishedPages = await pageRepo.find({
        where: { published: true },
      })
      const draftPages = await pageRepo.find({
        where: { published: false },
      })

      expect(publishedPages.length).toBe(2) // about-us, contact
      expect(draftPages.length).toBe(2) // draft legal pages
      draftPages.forEach((page: ContentPage) => {
        expect(page.title).toMatch(/^DRAFT:/)
      })
    })

    it('should create testimonials with demo ones unpublished', async () => {
      await seedService.run()

      const testimonialRepo = module.get<Repository<Testimonial>>('TestimonialRepository')
      const published = await testimonialRepo.find({
        where: { published: true },
      })
      const unpublished = await testimonialRepo.find({
        where: { published: false },
      })

      expect(published.length).toBe(3)
      expect(unpublished.length).toBe(2)
      unpublished.forEach((t: Testimonial) => {
        expect(t.name).toMatch(/^DEMO:/)
      })
    })

    it('should not publish placeholder legal text', async () => {
      await seedService.run()

      const pageRepo = module.get<Repository<ContentPage>>('ContentPageRepository')
      const draftLegal = await pageRepo.find({
        where: { published: false },
      })

      draftLegal.forEach((page: ContentPage) => {
        expect(page.description).toMatch(/placeholder|draft/i)
      })
    })
  })
})