import { Injectable, Logger } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, SelectQueryBuilder } from 'typeorm'
import { SiteSettings } from '../../entities/site-settings.entity'
import { Service } from '../../entities/service.entity'
import { Destination } from '../../entities/destination.entity'
import { GuideArticle } from '../../entities/guide-article.entity'
import { ContentPage } from '../../entities/content-page.entity'
import { Faq } from '../../entities/faq.entity'
import { Testimonial } from '../../entities/testimonial.entity'
import { Inquiry, InquiryStatus, InquirySource } from '../../entities/inquiry.entity'
import { InquiryPublicDto } from '../dto/inquiry-public.dto'
import { PaginationQueryDto, PaginatedResponseDto } from '../dto/pagination.dto'

/**
 * Public content service for read-only access to published content.
 * All methods enforce published-only filtering and return public DTOs.
 */
@Injectable()
export class PublicContentService {
  private readonly logger = new Logger(PublicContentService.name)

  constructor(
    @InjectRepository(SiteSettings)
    private readonly siteSettingsRepo: Repository<SiteSettings>,
    @InjectRepository(Service)
    private readonly serviceRepo: Repository<Service>,
    @InjectRepository(Destination)
    private readonly destinationRepo: Repository<Destination>,
    @InjectRepository(GuideArticle)
    private readonly guideArticleRepo: Repository<GuideArticle>,
    @InjectRepository(ContentPage)
    private readonly contentPageRepo: Repository<ContentPage>,
    @InjectRepository(Faq)
    private readonly faqRepo: Repository<Faq>,
    @InjectRepository(Testimonial)
    private readonly testimonialRepo: Repository<Testimonial>,
    @InjectRepository(Inquiry)
    private readonly inquiryRepo: Repository<Inquiry>,
  ) {}

  /**
   * Get site settings (singleton).
   * Always returns the single site settings record.
   */
  async getSiteSettings(): Promise<SiteSettings | null> {
    return this.siteSettingsRepo.findOne({ where: {} })
  }

  /**
   * Get paginated published services.
   */
  async getServices(pagination: PaginationQueryDto): Promise<PaginatedResponseDto<Service>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 10

    const query = this.serviceRepo
      .createQueryBuilder('service')
      .where('service.published = :published', { published: true })
      .andWhere('service.deletedAt IS NULL')
      .orderBy('service.order', 'ASC')
      .addOrderBy('service.createdAt', 'DESC')

    const [items, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount()

    return new PaginatedResponseDto(items, total, page, limit)
  }

  /**
   * Get published service by slug.
   */
  async getServiceBySlug(slug: string): Promise<Service | null> {
    return this.serviceRepo
      .createQueryBuilder('service')
      .where('service.slug = :slug', { slug })
      .andWhere('service.published = :published', { published: true })
      .andWhere('service.deletedAt IS NULL')
      .getOne()
  }

  /**
   * Get paginated published destinations.
   * Optional country filter.
   */
  async getDestinations(pagination: PaginationQueryDto, country?: string): Promise<PaginatedResponseDto<Destination>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 10

    const query = this.destinationRepo
      .createQueryBuilder('destination')
      .where('destination.published = :published', { published: true })
      .andWhere('destination.deletedAt IS NULL')

    if (country) {
      query.andWhere('destination.country = :country', { country })
    }

    query.orderBy('destination.order', 'ASC').addOrderBy('destination.createdAt', 'DESC')

    const [items, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount()

    return new PaginatedResponseDto(items, total, page, limit)
  }

  /**
   * Get published destination by slug.
   */
  async getDestinationBySlug(slug: string): Promise<Destination | null> {
    return this.destinationRepo
      .createQueryBuilder('destination')
      .where('destination.slug = :slug', { slug })
      .andWhere('destination.published = :published', { published: true })
      .andWhere('destination.deletedAt IS NULL')
      .getOne()
  }

  /**
   * Get paginated published guide articles.
   * Optional country filter.
   */
  async getGuideArticles(pagination: PaginationQueryDto, country?: string): Promise<PaginatedResponseDto<GuideArticle>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 10

    const query = this.guideArticleRepo
      .createQueryBuilder('guide')
      .where('guide.published = :published', { published: true })
      .andWhere('guide.deletedAt IS NULL')

    if (country) {
      query.andWhere('guide.country = :country', { country })
    }

    query.orderBy('guide.order', 'ASC').addOrderBy('guide.createdAt', 'DESC')

    const [items, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount()

    return new PaginatedResponseDto(items, total, page, limit)
  }

  /**
   * Get published guide article by slug.
   */
  async getGuideArticleBySlug(slug: string): Promise<GuideArticle | null> {
    return this.guideArticleRepo
      .createQueryBuilder('guide')
      .where('guide.slug = :slug', { slug })
      .andWhere('guide.published = :published', { published: true })
      .andWhere('guide.deletedAt IS NULL')
      .getOne()
  }

  /**
   * Get paginated published content pages.
   */
  async getContentPages(pagination: PaginationQueryDto): Promise<PaginatedResponseDto<ContentPage>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 10

    const query = this.contentPageRepo
      .createQueryBuilder('page')
      .where('page.published = :published', { published: true })
      .andWhere('page.deletedAt IS NULL')
      .orderBy('page.order', 'ASC')
      .addOrderBy('page.createdAt', 'DESC')

    const [items, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount()

    return new PaginatedResponseDto(items, total, page, limit)
  }

  /**
   * Get published content page by slug.
   */
  async getContentPageBySlug(slug: string): Promise<ContentPage | null> {
    return this.contentPageRepo
      .createQueryBuilder('page')
      .where('page.slug = :slug', { slug })
      .andWhere('page.published = :published', { published: true })
      .andWhere('page.deletedAt IS NULL')
      .getOne()
  }

  /**
   * Get paginated published FAQs.
   */
  async getFaqs(pagination: PaginationQueryDto): Promise<PaginatedResponseDto<Faq>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 10

    const query = this.faqRepo
      .createQueryBuilder('faq')
      .where('faq.published = :published', { published: true })
      .andWhere('faq.deletedAt IS NULL')
      .orderBy('faq.order', 'ASC')
      .addOrderBy('faq.createdAt', 'DESC')

    const [items, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount()

    return new PaginatedResponseDto(items, total, page, limit)
  }

  /**
   * Get paginated published testimonials.
   */
  async getTestimonials(pagination: PaginationQueryDto): Promise<PaginatedResponseDto<Testimonial>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 10

    const query = this.testimonialRepo
      .createQueryBuilder('testimonial')
      .where('testimonial.published = :published', { published: true })
      .andWhere('testimonial.deletedAt IS NULL')
      .orderBy('testimonial.order', 'ASC')
      .addOrderBy('testimonial.createdAt', 'DESC')

    const [items, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount()

    return new PaginatedResponseDto(items, total, page, limit)
  }

  /**
   * Create a new public inquiry.
   * Normalizes input, sets default status, and applies source tracking.
   */
  async createInquiry(data: {
    name: string
    email: string
    phone?: string | null
    service?: string | null
    message?: string | null
    origin?: string | null
    destination?: string | null
    departureDate?: string | null
    returnDate?: string | null
    inquiryType?: string | null
  }): Promise<InquiryPublicDto> {
    // Normalize email
    const normalizedEmail = data.email.trim().toLowerCase()

    // Normalize phone if provided
    const normalizedPhone = data.phone?.trim() || null

    // Normalize service if provided
    const normalizedService = data.service?.trim() || null

    // Normalize message if provided
    const normalizedMessage = data.message?.trim() || null

    const inquiry = this.inquiryRepo.create({
      name: data.name.trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      service: normalizedService,
      message: normalizedMessage,
      origin: data.origin?.trim().toUpperCase() || null,
      destination: data.destination?.trim().toUpperCase() || null,
      departureDate: data.departureDate?.trim() || null,
      returnDate: data.returnDate?.trim() || null,
      inquiryType: data.inquiryType?.trim() || null,
      status: InquiryStatus.NEW,
      source: InquirySource.WEBSITE,
    })

    const saved = await this.inquiryRepo.save(inquiry)
    this.logger.log(`New inquiry created: ${saved.id}`)

    return {
      id: saved.id,
      name: saved.name,
      email: saved.email,
      phone: saved.phone,
      service: saved.service,
      message: saved.message,
      origin: saved.origin,
      destination: saved.destination,
      departureDate: saved.departureDate,
      returnDate: saved.returnDate,
      inquiryType: saved.inquiryType,
      createdAt: saved.createdAt,
    }
  }
}