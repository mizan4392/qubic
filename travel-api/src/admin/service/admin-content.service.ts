import { Injectable, Logger, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, SelectQueryBuilder, Between } from 'typeorm'
import slugify from 'slugify'
import { Service } from '../../entities/service.entity'
import { Destination } from '../../entities/destination.entity'
import { GuideArticle } from '../../entities/guide-article.entity'
import { ContentPage } from '../../entities/content-page.entity'
import { Faq } from '../../entities/faq.entity'
import { Testimonial } from '../../entities/testimonial.entity'
import { SiteSettings } from '../../entities/site-settings.entity'
import { Inquiry, InquiryStatus } from '../../entities/inquiry.entity'
import { AdminPaginationQueryDto, AdminPaginatedResponseDto } from '../dto/admin-common.dto'
import { CreateServiceDto, UpdateServiceDto, ServiceAdminDto } from '../dto/service-admin.dto'
import { CreateDestinationDto, UpdateDestinationDto, DestinationAdminDto } from '../dto/destination-admin.dto'
import { CreateGuideArticleDto, UpdateGuideArticleDto, GuideArticleAdminDto } from '../dto/guide-article-admin.dto'
import { CreateContentPageDto, UpdateContentPageDto, ContentPageAdminDto } from '../dto/content-page-admin.dto'
import { CreateFaqDto, UpdateFaqDto, FaqAdminDto } from '../dto/faq-admin.dto'
import { CreateTestimonialDto, UpdateTestimonialDto, TestimonialAdminDto } from '../dto/testimonial-admin.dto'
import { UpdateSiteSettingsDto, SiteSettingsAdminDto } from '../dto/site-settings-admin.dto'
import { UpdateInquiryDto, InquiryAdminDto } from '../dto/inquiry-admin.dto'

/**
 * Admin content service for managing all content types with full CRUD operations.
 * Includes slug validation, duplicate prevention, and proper soft delete handling.
 */
@Injectable()
export class AdminContentService {
  private readonly logger = new Logger(AdminContentService.name)

  private flattenSeo<T extends {
    seo?: {
      seoTitle?: string | null
      seoDescription?: string | null
      seoImage?: string | null
    }
  }>(dto: T): Omit<T, 'seo'> & NonNullable<T['seo']> {
    const { seo, ...fields } = dto
    return { ...fields, ...seo } as Omit<T, 'seo'> & NonNullable<T['seo']>
  }

  constructor(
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
    @InjectRepository(SiteSettings)
    private readonly siteSettingsRepo: Repository<SiteSettings>,
    @InjectRepository(Inquiry)
    private readonly inquiryRepo: Repository<Inquiry>,
  ) {}

  /**
   * Generate unique slug from title, ensuring no conflicts.
   */
  private async generateUniqueSlug(
    repo: Repository<any>,
    title: string,
    excludeId?: string,
  ): Promise<string> {
    const baseSlug = slugify(title, { lower: true, strict: true, locale: 'en' }).substring(0, 200)
    let slug = baseSlug
    let counter = 1

    while (true) {
      const existing = await repo.findOne({
        where: { slug },
        ...(excludeId ? { id: excludeId } : {}),
      })

      if (!existing || (excludeId && existing.id === excludeId)) {
        return slug
      }

      slug = `${baseSlug}-${counter}`
      counter++

      if (counter > 1000) {
        throw new BadRequestException('Unable to generate unique slug')
      }
    }
  }

  /**
   * Validate slug format (lowercase, hyphens only).
   */
  private validateSlug(slug: string): void {
    if (!/^[a-z0-9-]+$/.test(slug)) {
      throw new BadRequestException('Slug must contain only lowercase letters, numbers, and hyphens')
    }
    if (slug.startsWith('-') || slug.endsWith('-')) {
      throw new BadRequestException('Slug cannot start or end with hyphen')
    }
    if (slug.includes('--')) {
      throw new BadRequestException('Slug cannot contain consecutive hyphens')
    }
  }

  // ============ SITE SETTINGS ============

  async getSiteSettings(): Promise<SiteSettings | null> {
    return this.siteSettingsRepo.findOne({ where: {} })
  }

  async updateSiteSettings(dto: UpdateSiteSettingsDto): Promise<SiteSettings> {
    const settings = await this.siteSettingsRepo.findOne({ where: {} })
    const data = { ...this.flattenSeo(dto), updatedAt: new Date() }

    if (settings) {
      await this.siteSettingsRepo.update(settings.id, data)
      return this.siteSettingsRepo.findOneOrFail({ where: { id: settings.id } })
    }

    return this.siteSettingsRepo.save(data)
  }

  // ============ SERVICES ============

  async getServices(pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<ServiceAdminDto>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 20
    const sortBy = pagination.sortBy ?? 'createdAt'
    const sortOrder = pagination.sortOrder ?? 'DESC'

    const query = this.serviceRepo.createQueryBuilder('service')

    if (pagination.published !== undefined) {
      query.andWhere('service.published = :published', { published: pagination.published })
    }

    if (pagination.search) {
      query.andWhere('service.title ILIKE :search', { search: `%${pagination.search}%` })
    }

    query
      .orderBy(`service.${sortBy}`, sortOrder)
      .skip((page - 1) * limit)
      .take(limit)

    const [items, total] = await query.getManyAndCount()
    return new AdminPaginatedResponseDto(items, total, page, limit)
  }

  async getServiceById(id: string): Promise<ServiceAdminDto> {
    const service = await this.serviceRepo.findOne({ where: { id } })
    if (!service) {
      throw new NotFoundException('Service not found')
    }
    return service
  }

  async getServiceBySlug(slug: string): Promise<ServiceAdminDto> {
    const service = await this.serviceRepo.findOne({ where: { slug } })
    if (!service) {
      throw new NotFoundException('Service not found')
    }
    return service
  }

  async createService(dto: CreateServiceDto): Promise<ServiceAdminDto> {
    this.validateSlug(dto.slug)

    const existing = await this.serviceRepo.findOne({ where: { slug: dto.slug } })
    if (existing) {
      throw new ConflictException('Slug already exists')
    }

    const service = this.serviceRepo.create({
      ...this.flattenSeo(dto),
      slug: dto.slug,
      imageUrl: dto.imageUrl ?? null,
      imageAlt: dto.imageAlt ?? null,
      content: dto.content ?? {},
      published: dto.published ?? false,
      order: dto.order ?? 0,
    })

    const saved = await this.serviceRepo.save(service)
    this.logger.log(`Service created: ${saved.id}`)
    return saved
  }

  async updateService(id: string, dto: UpdateServiceDto): Promise<ServiceAdminDto> {
    const service = await this.serviceRepo.findOne({ where: { id } })
    if (!service) {
      throw new NotFoundException('Service not found')
    }

    if (dto.slug && dto.slug !== service.slug) {
      this.validateSlug(dto.slug)
      const existing = await this.serviceRepo.findOne({ where: { slug: dto.slug } })
      if (existing) {
        throw new ConflictException('Slug already exists')
      }
    }

    const changes = this.flattenSeo(dto)
    if (dto.imageUrl !== undefined) changes.imageUrl = dto.imageUrl
    if (dto.imageAlt !== undefined) changes.imageAlt = dto.imageAlt

    await this.serviceRepo.update(id, { ...changes, updatedAt: new Date() } as any)
    return this.getServiceById(id)
  }

  async deleteService(id: string): Promise<void> {
    const service = await this.serviceRepo.findOne({ where: { id } })
    if (!service) {
      throw new NotFoundException('Service not found')
    }
    await this.serviceRepo.softDelete(id)
    this.logger.log(`Service soft deleted: ${id}`)
  }

  // ============ DESTINATIONS ============

  async getDestinations(pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<DestinationAdminDto>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 20
    const sortBy = pagination.sortBy ?? 'createdAt'
    const sortOrder = pagination.sortOrder ?? 'DESC'

    const query = this.destinationRepo.createQueryBuilder('destination')

    if (pagination.published !== undefined) {
      query.andWhere('destination.published = :published', { published: pagination.published })
    }
    if (pagination.search) {
      query.andWhere('destination.title ILIKE :search', { search: `%${pagination.search}%` })
    }

    query
      .orderBy(`destination.${sortBy}`, sortOrder)
      .skip((page - 1) * limit)
      .take(limit)

    const [items, total] = await query.getManyAndCount()
    return new AdminPaginatedResponseDto(items, total, page, limit)
  }

  async getDestinationById(id: string): Promise<DestinationAdminDto> {
    const destination = await this.destinationRepo.findOne({ where: { id } })
    if (!destination) {
      throw new NotFoundException('Destination not found')
    }
    return destination
  }

  async getDestinationBySlug(slug: string): Promise<DestinationAdminDto> {
    const destination = await this.destinationRepo.findOne({ where: { slug } })
    if (!destination) {
      throw new NotFoundException('Destination not found')
    }
    return destination
  }

  async createDestination(dto: CreateDestinationDto): Promise<DestinationAdminDto> {
    this.validateSlug(dto.slug)

    const existing = await this.destinationRepo.findOne({ where: { slug: dto.slug } })
    if (existing) {
      throw new ConflictException('Slug already exists')
    }

    const destination = this.destinationRepo.create({
      ...this.flattenSeo(dto),
      slug: dto.slug,
      published: dto.published ?? false,
      order: dto.order ?? 0,
    })

    const saved = await this.destinationRepo.save(destination)
    this.logger.log(`Destination created: ${saved.id}`)
    return saved
  }

  async updateDestination(id: string, dto: UpdateDestinationDto): Promise<DestinationAdminDto> {
    const destination = await this.destinationRepo.findOne({ where: { id } })
    if (!destination) {
      throw new NotFoundException('Destination not found')
    }

    if (dto.slug && dto.slug !== destination.slug) {
      this.validateSlug(dto.slug)
      const existing = await this.destinationRepo.findOne({ where: { slug: dto.slug } })
      if (existing) {
        throw new ConflictException('Slug already exists')
      }
    }

    await this.destinationRepo.update(id, { ...this.flattenSeo(dto), updatedAt: new Date() })
    return this.getDestinationById(id)
  }

  async deleteDestination(id: string): Promise<void> {
    const destination = await this.destinationRepo.findOne({ where: { id } })
    if (!destination) {
      throw new NotFoundException('Destination not found')
    }
    await this.destinationRepo.softDelete(id)
    this.logger.log(`Destination soft deleted: ${id}`)
  }

  // ============ GUIDE ARTICLES ============

  async getGuideArticles(pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<GuideArticleAdminDto>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 20
    const sortBy = pagination.sortBy ?? 'createdAt'
    const sortOrder = pagination.sortOrder ?? 'DESC'

    const query = this.guideArticleRepo.createQueryBuilder('guide')

    if (pagination.published !== undefined) {
      query.andWhere('guide.published = :published', { published: pagination.published })
    }
    if (pagination.search) {
      query.andWhere('guide.title ILIKE :search', { search: `%${pagination.search}%` })
    }

    query
      .orderBy(`guide.${sortBy}`, sortOrder)
      .skip((page - 1) * limit)
      .take(limit)

    const [items, total] = await query.getManyAndCount()
    return new AdminPaginatedResponseDto(items, total, page, limit)
  }

  async getGuideArticleById(id: string): Promise<GuideArticleAdminDto> {
    const guide = await this.guideArticleRepo.findOne({ where: { id } })
    if (!guide) {
      throw new NotFoundException('Guide article not found')
    }
    return guide
  }

  async getGuideArticleBySlug(slug: string): Promise<GuideArticleAdminDto> {
    const guide = await this.guideArticleRepo.findOne({ where: { slug } })
    if (!guide) {
      throw new NotFoundException('Guide article not found')
    }
    return guide
  }

  async createGuideArticle(dto: CreateGuideArticleDto): Promise<GuideArticleAdminDto> {
    this.validateSlug(dto.slug)

    const existing = await this.guideArticleRepo.findOne({ where: { slug: dto.slug } })
    if (existing) {
      throw new ConflictException('Slug already exists')
    }

    const guide = this.guideArticleRepo.create({
      ...this.flattenSeo(dto),
      slug: dto.slug,
      content: dto.content ?? {},
      requirements: dto.requirements ?? [],
      steps: dto.steps ?? [],
      faqs: dto.faqs ?? [],
      published: dto.published ?? false,
      order: dto.order ?? 0,
    })

    const saved = await this.guideArticleRepo.save(guide)
    this.logger.log(`Guide article created: ${saved.id}`)
    return saved
  }

  async updateGuideArticle(id: string, dto: UpdateGuideArticleDto): Promise<GuideArticleAdminDto> {
    const guide = await this.guideArticleRepo.findOne({ where: { id } })
    if (!guide) {
      throw new NotFoundException('Guide article not found')
    }

    if (dto.slug && dto.slug !== guide.slug) {
      this.validateSlug(dto.slug)
      const existing = await this.guideArticleRepo.findOne({ where: { slug: dto.slug } })
      if (existing) {
        throw new ConflictException('Slug already exists')
      }
    }

    await this.guideArticleRepo.update(id, { ...this.flattenSeo(dto), updatedAt: new Date() } as any)
    return this.getGuideArticleById(id)
  }

  async deleteGuideArticle(id: string): Promise<void> {
    const guide = await this.guideArticleRepo.findOne({ where: { id } })
    if (!guide) {
      throw new NotFoundException('Guide article not found')
    }
    await this.guideArticleRepo.softDelete(id)
    this.logger.log(`Guide article soft deleted: ${id}`)
  }

  // ============ CONTENT PAGES ============

  async getContentPages(pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<ContentPageAdminDto>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 20
    const sortBy = pagination.sortBy ?? 'createdAt'
    const sortOrder = pagination.sortOrder ?? 'DESC'

    const query = this.contentPageRepo.createQueryBuilder('page')

    if (pagination.published !== undefined) {
      query.andWhere('page.published = :published', { published: pagination.published })
    }
    if (pagination.search) {
      query.andWhere('page.title ILIKE :search', { search: `%${pagination.search}%` })
    }

    query
      .orderBy(`page.${sortBy}`, sortOrder)
      .skip((page - 1) * limit)
      .take(limit)

    const [items, total] = await query.getManyAndCount()
    return new AdminPaginatedResponseDto(items, total, page, limit)
  }

  async getContentPageById(id: string): Promise<ContentPageAdminDto> {
    const page = await this.contentPageRepo.findOne({ where: { id } })
    if (!page) {
      throw new NotFoundException('Content page not found')
    }
    return page
  }

  async getContentPageBySlug(slug: string): Promise<ContentPageAdminDto> {
    const page = await this.contentPageRepo.findOne({ where: { slug } })
    if (!page) {
      throw new NotFoundException('Content page not found')
    }
    return page
  }

  async createContentPage(dto: CreateContentPageDto): Promise<ContentPageAdminDto> {
    this.validateSlug(dto.slug)

    const existing = await this.contentPageRepo.findOne({ where: { slug: dto.slug } })
    if (existing) {
      throw new ConflictException('Slug already exists')
    }

    const page = this.contentPageRepo.create({
      ...this.flattenSeo(dto),
      slug: dto.slug,
      content: dto.content ?? {},
      published: dto.published ?? false,
      order: dto.order ?? 0,
    })

    const saved = await this.contentPageRepo.save(page)
    this.logger.log(`Content page created: ${saved.id}`)
    return saved
  }

  async updateContentPage(id: string, dto: UpdateContentPageDto): Promise<ContentPageAdminDto> {
    const page = await this.contentPageRepo.findOne({ where: { id } })
    if (!page) {
      throw new NotFoundException('Content page not found')
    }

    if (dto.slug && dto.slug !== page.slug) {
      this.validateSlug(dto.slug)
      const existing = await this.contentPageRepo.findOne({ where: { slug: dto.slug } })
      if (existing) {
        throw new ConflictException('Slug already exists')
      }
    }

    await this.contentPageRepo.update(id, { ...this.flattenSeo(dto), updatedAt: new Date() } as any)
    return this.getContentPageById(id)
  }

  async deleteContentPage(id: string): Promise<void> {
    const page = await this.contentPageRepo.findOne({ where: { id } })
    if (!page) {
      throw new NotFoundException('Content page not found')
    }
    await this.contentPageRepo.softDelete(id)
    this.logger.log(`Content page soft deleted: ${id}`)
  }

  // ============ FAQs ============

  async getFaqs(pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<FaqAdminDto>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 20
    const sortBy = pagination.sortBy ?? 'createdAt'
    const sortOrder = pagination.sortOrder ?? 'DESC'

    const query = this.faqRepo.createQueryBuilder('faq')

    if (pagination.published !== undefined) {
      query.andWhere('faq.published = :published', { published: pagination.published })
    }
    if (pagination.search) {
      query.andWhere('faq.question ILIKE :search', { search: `%${pagination.search}%` })
    }

    query
      .orderBy(`faq.${sortBy}`, sortOrder)
      .skip((page - 1) * limit)
      .take(limit)

    const [items, total] = await query.getManyAndCount()
    return new AdminPaginatedResponseDto(items, total, page, limit)
  }

  async getFaqById(id: string): Promise<FaqAdminDto> {
    const faq = await this.faqRepo.findOne({ where: { id } })
    if (!faq) {
      throw new NotFoundException('FAQ not found')
    }
    return faq
  }

  async createFaq(dto: CreateFaqDto): Promise<FaqAdminDto> {
    const faq = this.faqRepo.create({
      ...dto,
      published: dto.published ?? false,
      order: dto.order ?? 0,
    })

    const saved = await this.faqRepo.save(faq)
    this.logger.log(`FAQ created: ${saved.id}`)
    return saved
  }

  async updateFaq(id: string, dto: UpdateFaqDto): Promise<FaqAdminDto> {
    const faq = await this.faqRepo.findOne({ where: { id } })
    if (!faq) {
      throw new NotFoundException('FAQ not found')
    }

    await this.faqRepo.update(id, { ...dto, updatedAt: new Date() })
    return this.getFaqById(id)
  }

  async deleteFaq(id: string): Promise<void> {
    const faq = await this.faqRepo.findOne({ where: { id } })
    if (!faq) {
      throw new NotFoundException('FAQ not found')
    }
    await this.faqRepo.softDelete(id)
    this.logger.log(`FAQ soft deleted: ${id}`)
  }

  // ============ TESTIMONIALS ============

  async getTestimonials(pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<TestimonialAdminDto>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 20
    const sortBy = pagination.sortBy ?? 'createdAt'
    const sortOrder = pagination.sortOrder ?? 'DESC'

    const query = this.testimonialRepo.createQueryBuilder('testimonial')

    if (pagination.published !== undefined) {
      query.andWhere('testimonial.published = :published', { published: pagination.published })
    }
    if (pagination.search) {
      query.andWhere('testimonial.name ILIKE :search', { search: `%${pagination.search}%` })
    }

    query
      .orderBy(`testimonial.${sortBy}`, sortOrder)
      .skip((page - 1) * limit)
      .take(limit)

    const [items, total] = await query.getManyAndCount()
    return new AdminPaginatedResponseDto(items, total, page, limit)
  }

  async getTestimonialById(id: string): Promise<TestimonialAdminDto> {
    const testimonial = await this.testimonialRepo.findOne({ where: { id } })
    if (!testimonial) {
      throw new NotFoundException('Testimonial not found')
    }
    return testimonial
  }

  async createTestimonial(dto: CreateTestimonialDto): Promise<TestimonialAdminDto> {
    const testimonial = this.testimonialRepo.create({
      ...dto,
      published: dto.published ?? false,
      order: dto.order ?? 0,
      rating: dto.rating ?? 5,
    })

    const saved = await this.testimonialRepo.save(testimonial)
    this.logger.log(`Testimonial created: ${saved.id}`)
    return saved
  }

  async updateTestimonial(id: string, dto: UpdateTestimonialDto): Promise<TestimonialAdminDto> {
    const testimonial = await this.testimonialRepo.findOne({ where: { id } })
    if (!testimonial) {
      throw new NotFoundException('Testimonial not found')
    }

    await this.testimonialRepo.update(id, { ...dto, updatedAt: new Date() })
    return this.getTestimonialById(id)
  }

  async deleteTestimonial(id: string): Promise<void> {
    const testimonial = await this.testimonialRepo.findOne({ where: { id } })
    if (!testimonial) {
      throw new NotFoundException('Testimonial not found')
    }
    await this.testimonialRepo.softDelete(id)
    this.logger.log(`Testimonial soft deleted: ${id}`)
  }

  // ============ INQUIRIES ============

  async getInquiries(pagination: AdminPaginationQueryDto & { status?: string; inquiryType?: string }): Promise<AdminPaginatedResponseDto<InquiryAdminDto>> {
    const page = pagination.page ?? 1
    const limit = pagination.limit ?? 20
    const sortBy = pagination.sortBy ?? 'createdAt'
    const sortOrder = pagination.sortOrder ?? 'DESC'

    const query = this.inquiryRepo.createQueryBuilder('inquiry')

    if (pagination.status) {
      query.andWhere('inquiry.status = :status', { status: pagination.status })
    }
    if (pagination.inquiryType) {
      query.andWhere('inquiry.inquiryType = :inquiryType', { inquiryType: pagination.inquiryType })
    }
    if (pagination.search) {
      query.andWhere(
        '(inquiry.name ILIKE :search OR inquiry.email ILIKE :search OR inquiry.phone ILIKE :search OR inquiry.service ILIKE :search OR inquiry.message ILIKE :search)',
        { search: `%${pagination.search}%` },
      )
    }

    const sortColumn = pagination.sortBy === 'name' ? 'name' : 'createdAt'
    query
      .orderBy(`inquiry.${sortColumn}`, sortOrder)
      .skip((page - 1) * limit)
      .take(limit)

    const [items, total] = await query.getManyAndCount()
    return new AdminPaginatedResponseDto(items, total, page, limit)
  }

  async getInquiryById(id: string): Promise<InquiryAdminDto> {
    const inquiry = await this.inquiryRepo.findOne({ where: { id } })
    if (!inquiry) {
      throw new NotFoundException('Inquiry not found')
    }
    return inquiry
  }

  async updateInquiry(id: string, dto: UpdateInquiryDto): Promise<InquiryAdminDto> {
    const inquiry = await this.inquiryRepo.findOne({ where: { id } })
    if (!inquiry) {
      throw new NotFoundException('Inquiry not found')
    }

    const updateData: Partial<Inquiry> = { updatedAt: new Date() }
    if (dto.status !== undefined) updateData.status = dto.status
    if (dto.adminNotes !== undefined) updateData.adminNotes = dto.adminNotes

    // Handle status transitions with timestamps
    if (dto.status && dto.status !== inquiry.status) {
      if (dto.status === InquiryStatus.CONTACTED && !inquiry.contactedAt) {
        updateData.contactedAt = new Date()
      }
      if (dto.status === InquiryStatus.CLOSED && !inquiry.closedAt) {
        updateData.closedAt = new Date()
      }
    }

    await this.inquiryRepo.update(id, updateData)
    return this.getInquiryById(id)
  }

  async deleteInquiry(id: string): Promise<void> {
    const inquiry = await this.inquiryRepo.findOne({ where: { id } })
    if (!inquiry) {
      throw new NotFoundException('Inquiry not found')
    }
    await this.inquiryRepo.softDelete(id)
    this.logger.log(`Inquiry soft deleted: ${id}`)
  }
}