import { Controller, Get, Post, Patch, Delete, Param, Query, Body, HttpCode, HttpStatus, UseGuards, UseInterceptors, UploadedFile } from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBearerAuth, ApiBody, ApiConsumes } from '@nestjs/swagger'
import { JwtAuthGuard } from '../../auth/guard/jwt-auth.guard'
import { RolesGuard } from '../../auth/guard/roles.guard'
import { Roles, AdminRole } from '../../auth/guard/roles.guard'
import { AdminContentService } from '../service/admin-content.service'
import { AdminPaginationQueryDto, AdminPaginatedResponseDto } from '../dto/admin-common.dto'
import { CreateServiceDto, UpdateServiceDto, ServiceAdminDto } from '../dto/service-admin.dto'
import { CreateDestinationDto, UpdateDestinationDto, DestinationAdminDto } from '../dto/destination-admin.dto'
import { CreateGuideArticleDto, UpdateGuideArticleDto, GuideArticleAdminDto } from '../dto/guide-article-admin.dto'
import { CreateContentPageDto, UpdateContentPageDto, ContentPageAdminDto } from '../dto/content-page-admin.dto'
import { CreateFaqDto, UpdateFaqDto, FaqAdminDto } from '../dto/faq-admin.dto'
import { CreateTestimonialDto, UpdateTestimonialDto, TestimonialAdminDto } from '../dto/testimonial-admin.dto'
import { UpdateSiteSettingsDto, SiteSettingsAdminDto } from '../dto/site-settings-admin.dto'
import { UpdateInquiryDto, InquiryAdminDto, AdminPaginationQueryDto as InquiryPaginationQueryDto } from '../dto/inquiry-admin.dto'
import { LocalImageStorageService, UploadedImageFile } from '../service/local-image-storage.service'

/**
 * Admin CRUD controller for all content types.
 * All endpoints require authentication and appropriate roles.
 */
@ApiTags('admin')
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class AdminContentController {
  constructor(
    private readonly adminContentService: AdminContentService,
    private readonly localImageStorageService: LocalImageStorageService,
  ) {}

  // ============ SITE SETTINGS ============

  @Get('site-settings')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get site settings' })
  @ApiResponse({ status: 200, description: 'Site settings' })
  async getSiteSettings(): Promise<any> {
    return this.adminContentService.getSiteSettings()
  }

  @Patch('site-settings')
  @Roles(AdminRole.ADMIN)
  @ApiOperation({ summary: 'Update site settings' })
  @ApiResponse({ status: 200, description: 'Site settings updated' })
  async updateSiteSettings(@Body() dto: any): Promise<any> {
    return this.adminContentService.updateSiteSettings(dto)
  }

  // ============ SERVICES ============

  @Post('uploads/service-image')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', required: ['file'], properties: { file: { type: 'string', format: 'binary' } } } })
  @ApiOperation({ summary: 'Upload a service image (JPEG, PNG, or WebP; up to 5 MB)' })
  @ApiResponse({ status: 201, description: 'Image uploaded', schema: { example: { imageUrl: '/uploads/image.webp' } } })
  async uploadServiceImage(@UploadedFile() file: UploadedImageFile | undefined): Promise<{ imageUrl: string }> {
    return this.localImageStorageService.storeServiceImage(file)
  }

  @Post('uploads/destination-image')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 5 * 1024 * 1024 } }))
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', required: ['file'], properties: { file: { type: 'string', format: 'binary' } } } })
  @ApiOperation({ summary: 'Upload a destination image (JPEG, PNG, or WebP; up to 5 MB)' })
  @ApiResponse({ status: 201, description: 'Image uploaded', schema: { example: { imageUrl: '/uploads/image.webp' } } })
  async uploadDestinationImage(@UploadedFile() file: UploadedImageFile | undefined): Promise<{ imageUrl: string }> {
    return this.localImageStorageService.storeServiceImage(file)
  }

  @Get('services')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get paginated list of services' })
  @ApiResponse({ status: 200, description: 'Paginated services list', type: AdminPaginatedResponseDto<any> })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page', example: 20 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, description: 'Sort field', example: 'createdAt' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['ASC', 'DESC'], description: 'Sort order', example: 'DESC' })
  @ApiQuery({ name: 'published', required: false, type: Boolean, description: 'Filter by published status' })
  @ApiQuery({ name: 'search', required: false, type: String, description: 'Search query' })
  async getServices(@Query() pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<any>> {
    return this.adminContentService.getServices(pagination)
  }

  @Get('services/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get service by ID' })
  @ApiResponse({ status: 200, description: 'Service found' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  @ApiParam({ name: 'id', description: 'Service UUID' })
  async getServiceById(@Param('id') id: string): Promise<any> {
    return this.adminContentService.getServiceById(id)
  }

  @Get('services/slug/:slug')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get service by slug' })
  @ApiResponse({ status: 200, description: 'Service found' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  @ApiParam({ name: 'slug', description: 'Service slug' })
  async getServiceBySlug(@Param('slug') slug: string): Promise<any> {
    return this.adminContentService.getServiceBySlug(slug)
  }

  @Post('services')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Create new service' })
  @ApiResponse({ status: 201, description: 'Service created' })
  @ApiResponse({ status: 409, description: 'Slug already exists' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  async createService(@Body() dto: CreateServiceDto): Promise<ServiceAdminDto> {
    return this.adminContentService.createService(dto)
  }

  @Patch('services/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Update service' })
  @ApiResponse({ status: 200, description: 'Service updated' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  @ApiResponse({ status: 409, description: 'Slug already exists' })
  @ApiParam({ name: 'id', description: 'Service UUID' })
  async updateService(@Param('id') id: string, @Body() dto: UpdateServiceDto): Promise<ServiceAdminDto> {
    return this.adminContentService.updateService(id, dto)
  }

  @Delete('services/:id')
  @Roles(AdminRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Soft delete service (archive)' })
  @ApiResponse({ status: 204, description: 'Service archived' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  @ApiParam({ name: 'id', description: 'Service UUID' })
  async deleteService(@Param('id') id: string): Promise<void> {
    return this.adminContentService.deleteService(id)
  }

  // ============ DESTINATIONS ============

  @Get('destinations')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get paginated list of destinations' })
  @ApiResponse({ status: 200, description: 'Paginated destinations list', type: AdminPaginatedResponseDto<any> })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['ASC', 'DESC'], example: 'DESC' })
  @ApiQuery({ name: 'published', required: false, type: Boolean })
  @ApiQuery({ name: 'search', required: false, type: String })
  async getDestinations(@Query() pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<any>> {
    return this.adminContentService.getDestinations(pagination)
  }

  @Get('destinations/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get destination by ID' })
  @ApiResponse({ status: 200, description: 'Destination found' })
  @ApiResponse({ status: 404, description: 'Destination not found' })
  @ApiParam({ name: 'id', description: 'Destination UUID' })
  async getDestinationById(@Param('id') id: string): Promise<any> {
    return this.adminContentService.getDestinationById(id)
  }

  @Get('destinations/slug/:slug')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get destination by slug' })
  @ApiResponse({ status: 200, description: 'Destination found' })
  @ApiResponse({ status: 404, description: 'Destination not found' })
  @ApiParam({ name: 'slug', description: 'Destination slug' })
  async getDestinationBySlug(@Param('slug') slug: string): Promise<any> {
    return this.adminContentService.getDestinationBySlug(slug)
  }

  @Post('destinations')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Create new destination' })
  @ApiResponse({ status: 201, description: 'Destination created' })
  @ApiResponse({ status: 409, description: 'Slug already exists' })
  async createDestination(@Body() dto: any): Promise<any> {
    return this.adminContentService.createDestination(dto)
  }

  @Patch('destinations/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Update destination' })
  @ApiResponse({ status: 200, description: 'Destination updated' })
  @ApiResponse({ status: 404, description: 'Destination not found' })
  @ApiResponse({ status: 409, description: 'Slug already exists' })
  @ApiParam({ name: 'id', description: 'Destination UUID' })
  async updateDestination(@Param('id') id: string, @Body() dto: any): Promise<any> {
    return this.adminContentService.updateDestination(id, dto)
  }

  @Delete('destinations/:id')
  @Roles(AdminRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Soft delete destination (archive)' })
  @ApiResponse({ status: 204, description: 'Destination archived' })
  @ApiResponse({ status: 404, description: 'Destination not found' })
  @ApiParam({ name: 'id', description: 'Destination UUID' })
  async deleteDestination(@Param('id') id: string): Promise<void> {
    return this.adminContentService.deleteDestination(id)
  }

  // ============ GUIDE ARTICLES ============

  @Get('guides')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get paginated list of guide articles' })
  @ApiResponse({ status: 200, description: 'Paginated guide articles list', type: AdminPaginatedResponseDto<any> })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['ASC', 'DESC'], example: 'DESC' })
  @ApiQuery({ name: 'published', required: false, type: Boolean })
  @ApiQuery({ name: 'search', required: false, type: String })
  async getGuideArticles(@Query() pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<any>> {
    return this.adminContentService.getGuideArticles(pagination)
  }

  @Get('guides/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get guide article by ID' })
  @ApiResponse({ status: 200, description: 'Guide article found' })
  @ApiResponse({ status: 404, description: 'Guide article not found' })
  @ApiParam({ name: 'id', description: 'Guide article UUID' })
  async getGuideArticleById(@Param('id') id: string): Promise<any> {
    return this.adminContentService.getGuideArticleById(id)
  }

  @Get('guides/slug/:slug')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get guide article by slug' })
  @ApiResponse({ status: 200, description: 'Guide article found' })
  @ApiResponse({ status: 404, description: 'Guide article not found' })
  @ApiParam({ name: 'slug', description: 'Guide article slug' })
  async getGuideArticleBySlug(@Param('slug') slug: string): Promise<any> {
    return this.adminContentService.getGuideArticleBySlug(slug)
  }

  @Post('guides')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Create new guide article' })
  @ApiResponse({ status: 201, description: 'Guide article created' })
  @ApiResponse({ status: 409, description: 'Slug already exists' })
  async createGuideArticle(@Body() dto: any): Promise<any> {
    return this.adminContentService.createGuideArticle(dto)
  }

  @Patch('guides/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Update guide article' })
  @ApiResponse({ status: 200, description: 'Guide article updated' })
  @ApiResponse({ status: 404, description: 'Guide article not found' })
  @ApiResponse({ status: 409, description: 'Slug already exists' })
  @ApiParam({ name: 'id', description: 'Guide article UUID' })
  async updateGuideArticle(@Param('id') id: string, @Body() dto: any): Promise<any> {
    return this.adminContentService.updateGuideArticle(id, dto)
  }

  @Delete('guides/:id')
  @Roles(AdminRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Soft delete guide article (archive)' })
  @ApiResponse({ status: 204, description: 'Guide article archived' })
  @ApiResponse({ status: 404, description: 'Guide article not found' })
  @ApiParam({ name: 'id', description: 'Guide article UUID' })
  async deleteGuideArticle(@Param('id') id: string): Promise<void> {
    return this.adminContentService.deleteGuideArticle(id)
  }

  // ============ CONTENT PAGES ============

  @Get('pages')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get paginated list of content pages' })
  @ApiResponse({ status: 200, description: 'Paginated content pages list', type: AdminPaginatedResponseDto<any> })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['ASC', 'DESC'], example: 'DESC' })
  @ApiQuery({ name: 'published', required: false, type: Boolean })
  @ApiQuery({ name: 'search', required: false, type: String })
  async getContentPages(@Query() pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<any>> {
    return this.adminContentService.getContentPages(pagination)
  }

  @Get('pages/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get content page by ID' })
  @ApiResponse({ status: 200, description: 'Content page found' })
  @ApiResponse({ status: 404, description: 'Content page not found' })
  @ApiParam({ name: 'id', description: 'Content page UUID' })
  async getContentPageById(@Param('id') id: string): Promise<any> {
    return this.adminContentService.getContentPageById(id)
  }

  @Get('pages/slug/:slug')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get content page by slug' })
  @ApiResponse({ status: 200, description: 'Content page found' })
  @ApiResponse({ status: 404, description: 'Content page not found' })
  @ApiParam({ name: 'slug', description: 'Content page slug' })
  async getContentPageBySlug(@Param('slug') slug: string): Promise<any> {
    return this.adminContentService.getContentPageBySlug(slug)
  }

  @Post('pages')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Create new content page' })
  @ApiResponse({ status: 201, description: 'Content page created' })
  @ApiResponse({ status: 409, description: 'Slug already exists' })
  async createContentPage(@Body() dto: any): Promise<any> {
    return this.adminContentService.createContentPage(dto)
  }

  @Patch('pages/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Update content page' })
  @ApiResponse({ status: 200, description: 'Content page updated' })
  @ApiResponse({ status: 404, description: 'Content page not found' })
  @ApiResponse({ status: 409, description: 'Slug already exists' })
  @ApiParam({ name: 'id', description: 'Content page UUID' })
  async updateContentPage(@Param('id') id: string, @Body() dto: any): Promise<any> {
    return this.adminContentService.updateContentPage(id, dto)
  }

  @Delete('pages/:id')
  @Roles(AdminRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Soft delete content page (archive)' })
  @ApiResponse({ status: 204, description: 'Content page archived' })
  @ApiResponse({ status: 404, description: 'Content page not found' })
  @ApiParam({ name: 'id', description: 'Content page UUID' })
  async deleteContentPage(@Param('id') id: string): Promise<void> {
    return this.adminContentService.deleteContentPage(id)
  }

  // ============ FAQS ============

  @Get('faqs')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get paginated list of FAQs' })
  @ApiResponse({ status: 200, description: 'Paginated FAQs list', type: AdminPaginatedResponseDto<any> })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['ASC', 'DESC'], example: 'DESC' })
  @ApiQuery({ name: 'published', required: false, type: Boolean })
  @ApiQuery({ name: 'search', required: false, type: String })
  async getFaqs(@Query() pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<any>> {
    return this.adminContentService.getFaqs(pagination)
  }

  @Get('faqs/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get FAQ by ID' })
  @ApiResponse({ status: 200, description: 'FAQ found' })
  @ApiResponse({ status: 404, description: 'FAQ not found' })
  @ApiParam({ name: 'id', description: 'FAQ UUID' })
  async getFaqById(@Param('id') id: string): Promise<any> {
    return this.adminContentService.getFaqById(id)
  }

  @Post('faqs')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Create new FAQ' })
  @ApiResponse({ status: 201, description: 'FAQ created' })
  async createFaq(@Body() dto: any): Promise<any> {
    return this.adminContentService.createFaq(dto)
  }

  @Patch('faqs/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Update FAQ' })
  @ApiResponse({ status: 200, description: 'FAQ updated' })
  @ApiResponse({ status: 404, description: 'FAQ not found' })
  @ApiParam({ name: 'id', description: 'FAQ UUID' })
  async updateFaq(@Param('id') id: string, @Body() dto: any): Promise<any> {
    return this.adminContentService.updateFaq(id, dto)
  }

  @Delete('faqs/:id')
  @Roles(AdminRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Soft delete FAQ (archive)' })
  @ApiResponse({ status: 204, description: 'FAQ archived' })
  @ApiResponse({ status: 404, description: 'FAQ not found' })
  @ApiParam({ name: 'id', description: 'FAQ UUID' })
  async deleteFaq(@Param('id') id: string): Promise<void> {
    return this.adminContentService.deleteFaq(id)
  }

  // ============ TESTIMONIALS ============

  @Get('testimonials')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get paginated list of testimonials' })
  @ApiResponse({ status: 200, description: 'Paginated testimonials list', type: AdminPaginatedResponseDto<any> })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['ASC', 'DESC'], example: 'DESC' })
  @ApiQuery({ name: 'published', required: false, type: Boolean })
  @ApiQuery({ name: 'search', required: false, type: String })
  async getTestimonials(@Query() pagination: AdminPaginationQueryDto): Promise<AdminPaginatedResponseDto<any>> {
    return this.adminContentService.getTestimonials(pagination)
  }

  @Get('testimonials/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get testimonial by ID' })
  @ApiResponse({ status: 200, description: 'Testimonial found' })
  @ApiResponse({ status: 404, description: 'Testimonial not found' })
  @ApiParam({ name: 'id', description: 'Testimonial UUID' })
  async getTestimonialById(@Param('id') id: string): Promise<any> {
    return this.adminContentService.getTestimonialById(id)
  }

  @Post('testimonials')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Create new testimonial' })
  @ApiResponse({ status: 201, description: 'Testimonial created' })
  async createTestimonial(@Body() dto: any): Promise<any> {
    return this.adminContentService.createTestimonial(dto)
  }

  @Patch('testimonials/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Update testimonial' })
  @ApiResponse({ status: 200, description: 'Testimonial updated' })
  @ApiResponse({ status: 404, description: 'Testimonial not found' })
  @ApiParam({ name: 'id', description: 'Testimonial UUID' })
  async updateTestimonial(@Param('id') id: string, @Body() dto: any): Promise<any> {
    return this.adminContentService.updateTestimonial(id, dto)
  }

  @Delete('testimonials/:id')
  @Roles(AdminRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Soft delete testimonial (archive)' })
  @ApiResponse({ status: 204, description: 'Testimonial archived' })
  @ApiResponse({ status: 404, description: 'Testimonial not found' })
  @ApiParam({ name: 'id', description: 'Testimonial UUID' })
  async deleteTestimonial(@Param('id') id: string): Promise<void> {
    return this.adminContentService.deleteTestimonial(id)
  }

  // ============ INQUIRIES ============

  @Get('inquiries')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get paginated list of inquiries' })
  @ApiResponse({ status: 200, description: 'Paginated inquiries list', type: AdminPaginatedResponseDto<any> })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 20 })
  @ApiQuery({ name: 'sortBy', required: false, type: String, example: 'createdAt' })
  @ApiQuery({ name: 'sortOrder', required: false, enum: ['ASC', 'DESC'], example: 'DESC' })
  @ApiQuery({ name: 'status', required: false, enum: ['new', 'contacted', 'closed'] })
  @ApiQuery({ name: 'search', required: false, type: String })
  async getInquiries(@Query() pagination: InquiryPaginationQueryDto): Promise<AdminPaginatedResponseDto<InquiryAdminDto>> {
    return this.adminContentService.getInquiries(pagination)
  }

  @Get('inquiries/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Get inquiry by ID' })
  @ApiResponse({ status: 200, description: 'Inquiry found' })
  @ApiResponse({ status: 404, description: 'Inquiry not found' })
  @ApiParam({ name: 'id', description: 'Inquiry UUID' })
  async getInquiryById(@Param('id') id: string): Promise<InquiryAdminDto> {
    return this.adminContentService.getInquiryById(id)
  }

  @Patch('inquiries/:id')
  @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
  @ApiOperation({ summary: 'Update inquiry status and notes' })
  @ApiResponse({ status: 200, description: 'Inquiry updated' })
  @ApiResponse({ status: 404, description: 'Inquiry not found' })
  @ApiParam({ name: 'id', description: 'Inquiry UUID' })
  async updateInquiry(@Param('id') id: string, @Body() dto: UpdateInquiryDto): Promise<InquiryAdminDto> {
    return this.adminContentService.updateInquiry(id, dto)
  }

  @Delete('inquiries/:id')
  @Roles(AdminRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Soft delete inquiry (archive)' })
  @ApiResponse({ status: 204, description: 'Inquiry archived' })
  @ApiResponse({ status: 404, description: 'Inquiry not found' })
  @ApiParam({ name: 'id', description: 'Inquiry UUID' })
  async deleteInquiry(@Param('id') id: string): Promise<void> {
    return this.adminContentService.deleteInquiry(id)
  }
}
