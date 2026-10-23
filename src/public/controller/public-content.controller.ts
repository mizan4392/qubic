import { Controller, Get, Post, Param, Query, Body, HttpCode, HttpStatus, UseGuards, NotFoundException } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger'
import { ThrottlerGuard, Throttle } from '@nestjs/throttler'
import { PublicContentService } from '../service/public-content.service'
import { SiteSettingsPublicDto, ServicePublicDto, DestinationPublicDto, GuideArticlePublicDto, ContentPagePublicDto, FaqPublicDto, TestimonialPublicDto } from '../dto/content-public.dto'
import { CreateInquiryPublicDto, InquiryPublicDto } from '../dto/inquiry-public.dto'
import { PaginationQueryDto, PaginatedResponseDto } from '../dto/pagination.dto'

/**
 * Public content controller for website and public API consumers.
 * All endpoints are rate-limited and return only published content.
 */
@ApiTags('public')
@Controller('public')
@UseGuards(ThrottlerGuard)
export class PublicContentController {
  constructor(private readonly publicContentService: PublicContentService) {}

  // ============ Site Settings ============

  @Get('site-settings')
  @ApiOperation({ summary: 'Get site settings for public website' })
  @ApiResponse({ status: 200, description: 'Site settings retrieved', type: SiteSettingsPublicDto })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  async getSiteSettings(): Promise<SiteSettingsPublicDto> {
    const settings = await this.publicContentService.getSiteSettings()
    if (!settings) {
      throw new NotFoundException('Site settings not found')
    }
    return settings
  }

  // ============ Services ============

  @Get('services')
  @ApiOperation({ summary: 'Get paginated list of published services' })
  @ApiResponse({ status: 200, description: 'Paginated services list', type: PaginatedResponseDto<ServicePublicDto> })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (1-based)', example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (max 100)', example: 10 })
  async getServices(@Query() pagination: PaginationQueryDto): Promise<PaginatedResponseDto<ServicePublicDto>> {
    return this.publicContentService.getServices(pagination)
  }

  @Get('services/:slug')
  @ApiOperation({ summary: 'Get published service by slug' })
  @ApiResponse({ status: 200, description: 'Service found', type: ServicePublicDto })
  @ApiResponse({ status: 404, description: 'Service not found or not published' })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiParam({ name: 'slug', description: 'Service slug', example: 'tourist-visa-assistance' })
  async getServiceBySlug(@Param('slug') slug: string): Promise<ServicePublicDto> {
    const service = await this.publicContentService.getServiceBySlug(slug)
    if (!service) {
      throw new NotFoundException('Service not found')
    }
    return service
  }

  // ============ Destinations ============

  @Get('destinations')
  @ApiOperation({ summary: 'Get paginated list of published destinations' })
  @ApiResponse({ status: 200, description: 'Paginated destinations list', type: PaginatedResponseDto<DestinationPublicDto> })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (1-based)', example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (max 100)', example: 10 })
  @ApiQuery({ name: 'country', required: false, type: String, description: 'Filter by country', example: 'Indonesia' })
  async getDestinations(
    @Query() pagination: PaginationQueryDto,
    @Query('country') country?: string,
  ): Promise<PaginatedResponseDto<DestinationPublicDto>> {
    return this.publicContentService.getDestinations(pagination, country)
  }

  @Get('destinations/:slug')
  @ApiOperation({ summary: 'Get published destination by slug' })
  @ApiResponse({ status: 200, description: 'Destination found', type: DestinationPublicDto })
  @ApiResponse({ status: 404, description: 'Destination not found or not published' })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiParam({ name: 'slug', description: 'Destination slug', example: 'bali-indonesia' })
  async getDestinationBySlug(@Param('slug') slug: string): Promise<DestinationPublicDto> {
    const destination = await this.publicContentService.getDestinationBySlug(slug)
    if (!destination) {
      throw new NotFoundException('Destination not found')
    }
    return destination
  }

  // ============ Guide Articles ============

  @Get('guides')
  @ApiOperation({ summary: 'Get paginated list of published guide articles' })
  @ApiResponse({ status: 200, description: 'Paginated guide articles list', type: PaginatedResponseDto<GuideArticlePublicDto> })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (1-based)', example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (max 100)', example: 10 })
  @ApiQuery({ name: 'country', required: false, type: String, description: 'Filter by country', example: 'Schengen Area' })
  async getGuideArticles(
    @Query() pagination: PaginationQueryDto,
    @Query('country') country?: string,
  ): Promise<PaginatedResponseDto<GuideArticlePublicDto>> {
    return this.publicContentService.getGuideArticles(pagination, country)
  }

  @Get('guides/:slug')
  @ApiOperation({ summary: 'Get published guide article by slug' })
  @ApiResponse({ status: 200, description: 'Guide article found', type: GuideArticlePublicDto })
  @ApiResponse({ status: 404, description: 'Guide article not found or not published' })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiParam({ name: 'slug', description: 'Guide article slug', example: 'schengen-visa-guide' })
  async getGuideArticleBySlug(@Param('slug') slug: string): Promise<GuideArticlePublicDto> {
    const guide = await this.publicContentService.getGuideArticleBySlug(slug)
    if (!guide) {
      throw new NotFoundException('Guide article not found')
    }
    return guide
  }

  // ============ Content Pages ============

  @Get('pages')
  @ApiOperation({ summary: 'Get paginated list of published content pages' })
  @ApiResponse({ status: 200, description: 'Paginated content pages list', type: PaginatedResponseDto<ContentPagePublicDto> })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (1-based)', example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (max 100)', example: 10 })
  async getContentPages(@Query() pagination: PaginationQueryDto): Promise<PaginatedResponseDto<ContentPagePublicDto>> {
    return this.publicContentService.getContentPages(pagination)
  }

  @Get('pages/:slug')
  @ApiOperation({ summary: 'Get published content page by slug' })
  @ApiResponse({ status: 200, description: 'Content page found', type: ContentPagePublicDto })
  @ApiResponse({ status: 404, description: 'Content page not found or not published' })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiParam({ name: 'slug', description: 'Content page slug', example: 'about-us' })
  async getContentPageBySlug(@Param('slug') slug: string): Promise<ContentPagePublicDto> {
    const page = await this.publicContentService.getContentPageBySlug(slug)
    if (!page) {
      throw new NotFoundException('Content page not found')
    }
    return page
  }

  // ============ FAQs ============

  @Get('faqs')
  @ApiOperation({ summary: 'Get paginated list of published FAQs' })
  @ApiResponse({ status: 200, description: 'Paginated FAQs list', type: PaginatedResponseDto<FaqPublicDto> })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (1-based)', example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (max 100)', example: 10 })
  async getFaqs(@Query() pagination: PaginationQueryDto): Promise<PaginatedResponseDto<FaqPublicDto>> {
    return this.publicContentService.getFaqs(pagination)
  }

  // ============ Testimonials ============

  @Get('testimonials')
  @ApiOperation({ summary: 'Get paginated list of published testimonials' })
  @ApiResponse({ status: 200, description: 'Paginated testimonials list', type: PaginatedResponseDto<TestimonialPublicDto> })
  @ApiResponse({ status: 429, description: 'Too many requests' })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (1-based)', example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page (max 100)', example: 10 })
  async getTestimonials(@Query() pagination: PaginationQueryDto): Promise<PaginatedResponseDto<TestimonialPublicDto>> {
    return this.publicContentService.getTestimonials(pagination)
  }

  // ============ Inquiries ============

  @Post('inquiries')
  @HttpCode(HttpStatus.CREATED)
  @Throttle({ default: { limit: 5, ttl: 60000 } }) // 5 requests per minute for inquiries
  @ApiOperation({ summary: 'Submit a new inquiry from the public website' })
  @ApiResponse({ status: 201, description: 'Inquiry submitted successfully', type: InquiryPublicDto })
  @ApiResponse({ status: 400, description: 'Validation error' })
  @ApiResponse({ status: 429, description: 'Too many requests - rate limit exceeded' })
  async createInquiry(@Body() dto: CreateInquiryPublicDto): Promise<InquiryPublicDto> {
    return this.publicContentService.createInquiry(dto)
  }
}