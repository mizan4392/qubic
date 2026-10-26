import { Injectable, Logger } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, QueryDeepPartialEntity } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { AdminUser, AdminRole } from '../../entities/admin-user.entity'
import { Service } from '../../entities/service.entity'
import { Faq } from '../../entities/faq.entity'
import { Destination } from '../../entities/destination.entity'
import { GuideArticle } from '../../entities/guide-article.entity'
import { ContentPage } from '../../entities/content-page.entity'
import { Testimonial } from '../../entities/testimonial.entity'
import { SiteSettings } from '../../entities/site-settings.entity'

/**
 * Service for database seeding.
 * Creates initial admin user, site settings, and sample content.
 * All operations are idempotent - safe to run multiple times.
 */
@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name)

  constructor(
    @InjectRepository(AdminUser)
    private readonly adminUserRepo: Repository<AdminUser>,
    @InjectRepository(Service)
    private readonly serviceRepo: Repository<Service>,
    @InjectRepository(Faq)
    private readonly faqRepo: Repository<Faq>,
    @InjectRepository(Destination)
    private readonly destinationRepo: Repository<Destination>,
    @InjectRepository(GuideArticle)
    private readonly guideArticleRepo: Repository<GuideArticle>,
    @InjectRepository(ContentPage)
    private readonly contentPageRepo: Repository<ContentPage>,
    @InjectRepository(Testimonial)
    private readonly testimonialRepo: Repository<Testimonial>,
    @InjectRepository(SiteSettings)
    private readonly siteSettingsRepo: Repository<SiteSettings>,
  ) {}

  /**
   * Run all seed operations.
   * Throws if required environment variables are missing.
   */
  async run(): Promise<void> {
    this.logger.log('Starting database seed...')

    // Validate required environment variables
    this.validateEnv()

    // Seed in order of dependencies
    await this.seedSiteSettings()
    await this.seedAdminUser()
    await this.seedServices()
    await this.seedFaqs()
    await this.seedDestinations()
    await this.seedGuideArticles()
    await this.seedContentPages()
    await this.seedTestimonials()

    this.logger.log('Database seed completed successfully!')
  }

  /**
   * Validate required environment variables for seeding.
   */
  private validateEnv(): void {
    const required = ['SEED_ADMIN_EMAIL', 'SEED_ADMIN_PASSWORD']
    const missing = required.filter((key) => !process.env[key])

    if (missing.length > 0) {
      const error = `Missing required environment variables for seeding: ${missing.join(', ')}. ` +
        'Please set them in your .env file.'
      this.logger.error(error)
      throw new Error(error)
    }

    // Warn if using default password in production
    if (process.env.NODE_ENV === 'production' && process.env.SEED_ADMIN_PASSWORD === 'changeme123') {
      this.logger.warn('WARNING: Using default admin password in production! Please change SEED_ADMIN_PASSWORD.')
    }
  }

  /**
   * Seed site settings (singleton).
   * Uses upsert to ensure settings exist with defaults.
   */
  private async seedSiteSettings(): Promise<void> {
    this.logger.log('Seeding site settings...')

    const existing = await this.siteSettingsRepo.findOne({ where: {} })

    const settings = {
      siteName: 'Qubic International Travel',
      tagline: 'Your trusted travel partner',
      heroTitle: 'Your World, Simplified.',
      heroSubtitle: 'Discover amazing destinations with confidence. We handle visas, flights, and everything in between.',
      seoTitle: 'Qubic International Travel | Visa & Travel Services',
      seoDescription: 'Professional visa processing and travel planning services. Fast, reliable, and stress-free.',
      socials: {
        facebook: null,
        instagram: null,
        twitter: null,
        linkedin: null,
        whatsapp: null,
      },
    }

    if (existing) {
      // Update only non-sensitive fields
      await this.siteSettingsRepo.update(existing.id, settings)
      this.logger.log('Site settings updated')
    } else {
      await this.siteSettingsRepo.save(settings)
      this.logger.log('Site settings created')
    }
  }

  /**
   * Seed admin user.
   * Uses email as stable unique key - safe to rerun.
   */
  private async seedAdminUser(): Promise<void> {
    this.logger.log('Seeding admin user...')

    const email = process.env.SEED_ADMIN_EMAIL!
    const password = process.env.SEED_ADMIN_PASSWORD!

    const existing = await this.adminUserRepo.findOne({ where: { email } })

    const passwordHash = await bcrypt.hash(password, 12)

    if (existing) {
      // Update password hash in case it changed
      await this.adminUserRepo.update(existing.id, {
        passwordHash,
        isActive: true,
        role: AdminRole.ADMIN,
      })
      this.logger.log(`Admin user updated: ${email}`)
    } else {
      await this.adminUserRepo.save({
        email,
        passwordHash,
        name: 'System Administrator',
        role: AdminRole.ADMIN,
        isActive: true,
      })
      this.logger.log(`Admin user created: ${email}`)
    }
  }

  /**
   * Seed sample services.
   * Uses slug as stable unique key.
   */
  private async seedServices(): Promise<void> {
    this.logger.log('Seeding services...')

    const services: Partial<Service>[] = [
      {
        title: 'Tourist Visa Assistance',
        slug: 'tourist-visa-assistance',
        description: 'Complete support for tourist visa applications including document preparation, appointment scheduling, and submission guidance.',
        icon: 'passport',
        order: 1,
        published: true,
        content: {
          processingTime: '5-15 business days',
          validity: 'Up to 90 days',
          price: 'From $50',
        },
        seoTitle: 'Tourist Visa Assistance | Qubic International Travel',
        seoDescription: 'Expert tourist visa assistance for worldwide destinations. Fast processing, document review, and submission support.',
      },
      {
        title: 'Business Visa Services',
        slug: 'business-visa-services',
        description: 'Specialized business visa processing for corporate travelers, including invitation letters and expedited options.',
        icon: 'briefcase',
        order: 2,
        published: true,
        content: {
          processingTime: '3-10 business days',
          validity: 'Up to 1 year',
          price: 'From $75',
        },
        seoTitle: 'Business Visa Services | Qubic International Travel',
        seoDescription: 'Professional business visa services for corporate travel. Expedited processing and document preparation.',
      },
      {
        title: 'Student Visa Guidance',
        slug: 'student-visa-guidance',
        description: 'Comprehensive student visa support for study abroad programs, including university admission coordination.',
        icon: 'graduation-cap',
        order: 3,
        published: true,
        content: {
          processingTime: '4-12 weeks',
          validity: 'Duration of study program',
          price: 'From $100',
        },
        seoTitle: 'Student Visa Guidance | Qubic International Travel',
        seoDescription: 'Student visa application support for international education. University coordination and document assistance.',
      },
      {
        title: 'Work Permit Processing',
        slug: 'work-permit-processing',
        description: 'End-to-end work permit and employment visa services for professionals relocating internationally.',
        icon: 'work',
        order: 4,
        published: false,
        content: {
          processingTime: '2-6 months',
          validity: 'Employment contract duration',
          price: 'From $200',
        },
        seoTitle: 'Work Permit Processing | Qubic International Travel',
        seoDescription: 'Work permit and employment visa services for international professionals. Complete documentation support.',
      },
    ]

    for (const service of services) {
      const existing = await this.serviceRepo.findOne({ where: { slug: service.slug } })

      if (existing) {
        await this.serviceRepo.update(existing.id, service as QueryDeepPartialEntity<Service>)
      } else {
        await this.serviceRepo.save(service)
      }
    }

    this.logger.log(`Seeded ${services.length} services`)
  }

  /**
   * Seed FAQs.
   * Uses question as stable unique key.
   */
  private async seedFaqs(): Promise<void> {
    this.logger.log('Seeding FAQs...')

    const faqs: Partial<Faq>[] = [
      {
        question: 'How long does visa processing take?',
        answer: 'Processing times vary by country and visa type. Tourist visas typically take 5-15 business days, while work permits can take 2-6 months. We provide estimated timelines during your consultation.',
        order: 1,
        published: true,
      },
      {
        question: 'What documents do I need for a visa application?',
        answer: 'Required documents typically include a valid passport, passport photos, completed application forms, proof of financial means, travel itinerary, and accommodation details. Specific requirements vary by destination.',
        order: 2,
        published: true,
      },
      {
        question: 'Can you guarantee visa approval?',
        answer: 'No agency can guarantee visa approval as the decision rests solely with the issuing embassy or consulate. However, we maximize your chances by ensuring complete, accurate applications with all required supporting documents.',
        order: 3,
        published: true,
      },
      {
        question: 'Do you offer expedited processing?',
        answer: 'Yes, expedited processing is available for certain visa types and destinations. Additional fees apply and not all countries offer this option. Contact us for specific availability.',
        order: 4,
        published: true,
      },
      {
        question: 'What if my visa is denied?',
        answer: 'If your visa is denied, we review the rejection reasons and advise on reapplication or appeal options where available. Some countries allow appeals, while others require a new application after addressing the issues.',
        order: 5,
        published: true,
      },
    ]

    for (const faq of faqs) {
      const existing = await this.faqRepo.findOne({ where: { question: faq.question } })

      if (existing) {
        await this.faqRepo.update(existing.id, faq)
      } else {
        await this.faqRepo.save(faq)
      }
    }

    this.logger.log(`Seeded ${faqs.length} FAQs`)
  }

  /**
   * Seed sample destinations (draft/unpublished).
   * These are clearly labeled as draft examples.
   */
  private async seedDestinations(): Promise<void> {
    this.logger.log('Seeding sample destinations (draft)...')

    const destinations: Partial<Destination>[] = [
      {
        title: 'DRAFT: Bali, Indonesia',
        slug: 'draft-bali-indonesia',
        country: 'Indonesia',
        description: 'Draft example - Tropical paradise with temples, rice terraces, and vibrant culture.',
        imageUrl: null,
        price: '$899+',
        order: 1,
        published: false,
        seoTitle: 'Bali Travel Package | Qubic International Travel',
        seoDescription: 'Discover Bali with our custom travel packages. Temples, beaches, and cultural experiences.',
      },
      {
        title: 'DRAFT: Kyoto, Japan',
        slug: 'draft-kyoto-japan',
        country: 'Japan',
        description: 'Draft example - Ancient capital with temples, gardens, and traditional culture.',
        imageUrl: null,
        price: '$1,299+',
        order: 2,
        published: false,
        seoTitle: 'Kyoto Travel Package | Qubic International Travel',
        seoDescription: 'Experience Kyoto\'s temples and traditions with our curated travel packages.',
      },
    ]

    for (const dest of destinations) {
      const existing = await this.destinationRepo.findOne({ where: { slug: dest.slug } })

      if (existing) {
        await this.destinationRepo.update(existing.id, dest)
      } else {
        await this.destinationRepo.save(dest)
      }
    }

    this.logger.log(`Seeded ${destinations.length} draft destinations`)
  }

  /**
   * Seed guide articles (draft examples).
   */
  private async seedGuideArticles(): Promise<void> {
    this.logger.log('Seeding guide articles (draft)...')

    const guides: Partial<GuideArticle>[] = [
      {
        title: 'DRAFT: Schengen Visa Complete Guide',
        slug: 'draft-schengen-visa-guide',
        country: 'Schengen Area',
        description: 'Draft example - Comprehensive guide to Schengen visa requirements and application process.',
        content: {
          sections: ['Requirements', 'Application Process', 'Tips', 'Common Mistakes'],
        },
        requirements: [
          'Valid passport (3+ months beyond stay)',
          'Travel insurance (€30,000 minimum)',
          'Flight itinerary',
          'Accommodation proof',
          'Financial means proof',
        ],
        steps: [
          'Determine which embassy to apply to',
          'Gather all required documents',
          'Book appointment',
          'Attend appointment with documents',
          'Wait for processing',
        ],
        faqs: [
          { question: 'How long can I stay?', answer: 'Up to 90 days in any 180-day period.' },
          { question: 'Can I work on a Schengen visa?', answer: 'No, a separate work permit is required.' },
        ],
        order: 1,
        published: false,
        seoTitle: 'Schengen Visa Guide | Qubic International Travel',
        seoDescription: 'Complete guide to Schengen visa requirements, application process, and tips.',
      },
    ]

    for (const guide of guides) {
      const existing = await this.guideArticleRepo.findOne({ where: { slug: guide.slug } })

      if (existing) {
        await this.guideArticleRepo.update(existing.id, guide as QueryDeepPartialEntity<GuideArticle>)
      } else {
        await this.guideArticleRepo.save(guide)
      }
    }

    this.logger.log(`Seeded ${guides.length} draft guide articles`)
  }

  /**
   * Seed content pages.
   * Uses slug as stable unique key.
   */
  private async seedContentPages(): Promise<void> {
    this.logger.log('Seeding content pages...')

    const pages: Partial<ContentPage>[] = [
      {
        title: 'About Us',
        slug: 'about-us',
        description: 'Learn about our mission and team.',
        content: {
          sections: [
            { type: 'heading', content: 'Our Mission' },
            { type: 'paragraph', content: 'To make international travel accessible and stress-free for everyone.' },
            { type: 'heading', content: 'Our Values' },
            { type: 'list', content: ['Integrity', 'Excellence', 'Customer First', 'Transparency'] },
          ],
        },
        order: 1,
        published: true,
        seoTitle: 'About Qubic International Travel',
        seoDescription: 'Learn about Qubic International Travel - your trusted partner for visa and travel services.',
      },
      {
        title: 'Contact',
        slug: 'contact',
        description: 'Get in touch with our team.',
        content: {
          sections: [
            { type: 'heading', content: 'Contact Information' },
            { type: 'paragraph', content: 'Email: info@qubictravel.com' },
            { type: 'paragraph', content: 'Phone: +1 (555) 123-4567' },
            { type: 'paragraph', content: 'Hours: Mon-Fri 9am-6pm EST' },
          ],
        },
        order: 2,
        published: true,
        seoTitle: 'Contact Us | Qubic International Travel',
        seoDescription: 'Contact Qubic International Travel for visa and travel assistance.',
      },
      {
        title: 'DRAFT: Legal - Terms of Service',
        slug: 'draft-terms-of-service',
        description: 'Draft placeholder - Do not publish. Replace with actual legal terms.',
        content: {
          sections: [
            { type: 'heading', content: 'DRAFT - Terms of Service' },
            { type: 'paragraph', content: 'This is a draft placeholder. Replace with actual legal terms before publishing.' },
          ],
        },
        order: 99,
        published: false,
        seoTitle: 'Terms of Service | Qubic International Travel',
        seoDescription: 'Terms of service for Qubic International Travel services.',
      },
      {
        title: 'DRAFT: Legal - Privacy Policy',
        slug: 'draft-privacy-policy',
        description: 'Draft placeholder - Do not publish. Replace with actual privacy policy.',
        content: {
          sections: [
            { type: 'heading', content: 'DRAFT - Privacy Policy' },
            { type: 'paragraph', content: 'This is a draft placeholder. Replace with actual privacy policy before publishing.' },
          ],
        },
        order: 100,
        published: false,
        seoTitle: 'Privacy Policy | Qubic International Travel',
        seoDescription: 'Privacy policy for Qubic International Travel services.',
      },
    ]

    for (const page of pages) {
      const existing = await this.contentPageRepo.findOne({ where: { slug: page.slug } })

      if (existing) {
        await this.contentPageRepo.update(existing.id, page as QueryDeepPartialEntity<ContentPage>)
      } else {
        await this.contentPageRepo.save(page)
      }
    }

    this.logger.log(`Seeded ${pages.length} content pages`)
  }

  /**
   * Seed testimonials.
   * Demo testimonials are explicitly unpublished.
   */
  private async seedTestimonials(): Promise<void> {
    this.logger.log('Seeding testimonials...')

    const testimonials: Partial<Testimonial>[] = [
      {
        name: 'Sarah Mitchell',
        role: 'Frequent Business Traveler',
        text: 'Qubic made my business visa process seamless. Their team handled everything professionally and kept me informed at every step.',
        imageUrl: null,
        rating: 5,
        order: 1,
        published: true,
      },
      {
        name: 'James Chen',
        role: 'Study Abroad Student',
        text: 'The student visa guidance was invaluable. They coordinated with my university and ensured all documents were perfect.',
        imageUrl: null,
        rating: 5,
        order: 2,
        published: true,
      },
      {
        name: 'Maria Rodriguez',
        role: 'Family Vacation Planner',
        text: 'Our family tourist visas were processed quickly. Excellent communication and support throughout the entire process.',
        imageUrl: null,
        rating: 5,
        order: 3,
        published: true,
      },
      // Demo testimonials - explicitly UNPUBLISHED
      {
        name: 'DEMO: John Doe',
        role: 'Demo Customer',
        text: 'This is a demo testimonial. Do not publish. Replace with real customer feedback.',
        imageUrl: null,
        rating: 5,
        order: 99,
        published: false,
      },
      {
        name: 'DEMO: Jane Smith',
        role: 'Demo Customer',
        text: 'Another demo testimonial. This will not appear on the public website.',
        imageUrl: null,
        rating: 4,
        order: 100,
        published: false,
      },
    ]

    for (const testimonial of testimonials) {
      // Use name + text combination as composite key for idempotency
      const existing = await this.testimonialRepo.findOne({
        where: { name: testimonial.name, text: testimonial.text },
      })

      if (existing) {
        await this.testimonialRepo.update(existing.id, testimonial)
      } else {
        await this.testimonialRepo.save(testimonial)
      }
    }

    this.logger.log(`Seeded ${testimonials.length} testimonials (${testimonials.filter(t => t.published).length} published)`)
  }
}