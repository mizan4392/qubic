import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsUrl, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsEnum, IsNumber, IsUUID } from 'class-validator'

/**
 * Public site settings response
 * Only exposes fields needed for public website rendering
 */
export class SiteSettingsPublicDto {
  @ApiProperty({ example: 'Qubic International Travel' })
  @Expose()
  @IsString()
  siteName!: string

  @ApiProperty({ example: 'Your trusted travel partner' })
  @Expose()
  @IsString()
  tagline!: string

  @ApiPropertyOptional({ example: 'https://example.com/logo.png' })
  @Expose()
  @IsOptional()
  @IsUrl()
  logoUrl?: string | null

  @ApiPropertyOptional({ example: '+1 (555) 123-4567' })
  @Expose()
  @IsOptional()
  @IsString()
  phone?: string | null

  @ApiPropertyOptional({ example: '+1 (555) 123-4567' })
  @Expose()
  @IsOptional()
  @IsString()
  whatsapp?: string | null

  @ApiPropertyOptional({ example: 'info@example.com' })
  @Expose()
  @IsOptional()
  @IsString()
  email?: string | null

  @ApiPropertyOptional({ example: '123 Travel St, City, Country' })
  @Expose()
  @IsOptional()
  @IsString()
  address?: string | null

  @ApiPropertyOptional({ example: 'Mon-Fri 9am-6pm EST' })
  @Expose()
  @IsOptional()
  @IsString()
  hours?: string | null

  @ApiPropertyOptional({ example: '<iframe src="..."></iframe>' })
  @Expose()
  @IsOptional()
  @IsString()
  mapEmbed?: string | null

  @ApiProperty({ example: { facebook: 'https://facebook.com/...', instagram: 'https://instagram.com/...' } })
  @Expose()
  @IsOptional()
  socials!: Record<string, string | null>

  @ApiProperty({ example: 'Your World, Simplified.' })
  @Expose()
  @IsString()
  heroTitle!: string

  @ApiPropertyOptional({ example: 'Discover amazing destinations with confidence.' })
  @Expose()
  @IsOptional()
  @IsString()
  heroSubtitle?: string | null

  @ApiPropertyOptional({ example: 'Qubic International Travel | Visa & Travel Services' })
  @Expose()
  @IsOptional()
  @IsString()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Professional visa processing and travel planning services.' })
  @Expose()
  @IsOptional()
  @IsString()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/favicon.ico' })
  @Expose()
  @IsOptional()
  @IsUrl()
  faviconUrl?: string | null
}

/**
 * Public service response
 */
export class ServicePublicDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  @IsUUID()
  id!: string

  @ApiProperty({ example: 'Tourist Visa Assistance' })
  @Expose()
  @IsString()
  title!: string

  @ApiProperty({ example: 'tourist-visa-assistance' })
  @Expose()
  @IsString()
  slug!: string

  @ApiPropertyOptional({ example: 'Complete support for tourist visa applications...' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiPropertyOptional({ example: 'passport' })
  @Expose()
  @IsOptional()
  @IsString()
  icon?: string | null

  @ApiPropertyOptional({ example: '/uploads/7f1227e4-19a2-4c60-9de4-a38e84d8203d.webp' })
  @Expose()
  @IsOptional()
  @IsString()
  imageUrl?: string | null

  @ApiPropertyOptional({ example: 'Travel consultant assisting a customer' })
  @Expose()
  @IsOptional()
  @IsString()
  imageAlt?: string | null

  @ApiPropertyOptional({ example: 1 })
  @Expose()
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number

  @ApiProperty({ example: false })
  @Expose()
  @IsBoolean()
  noindex!: boolean

  @ApiProperty({ example: { processingTime: '5-15 business days', validity: 'Up to 90 days', price: 'From $50' } })
  @Expose()
  @IsOptional()
  content!: Record<string, unknown>

  @ApiPropertyOptional({ example: 'Tourist Visa Assistance | Qubic International Travel' })
  @Expose()
  @IsOptional()
  @IsString()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Expert tourist visa assistance for worldwide destinations...' })
  @Expose()
  @IsOptional()
  @IsString()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/service-image.jpg' })
  @Expose()
  @IsOptional()
  @IsUrl()
  seoImage?: string | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  createdAt?: Date | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  updatedAt?: Date | null
}

/**
 * Public destination response
 */
export class DestinationPublicDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  @IsUUID()
  id!: string

  @ApiProperty({ example: 'Bali, Indonesia' })
  @Expose()
  @IsString()
  title!: string

  @ApiProperty({ example: 'bali-indonesia' })
  @Expose()
  @IsString()
  slug!: string

  @ApiPropertyOptional({ example: 'Indonesia' })
  @Expose()
  @IsOptional()
  @IsString()
  country?: string | null

  @ApiPropertyOptional({ example: 'Tropical paradise with temples, rice terraces, and vibrant culture.' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/bali.jpg' })
  @Expose()
  @IsOptional()
  @IsString()
  imageUrl?: string | null

  @ApiPropertyOptional({ example: 'Tropical paradise with temples' })
  @Expose()
  @IsOptional()
  @IsString()
  imageAlt?: string | null

  @ApiPropertyOptional({ example: '$899+' })
  @Expose()
  @IsOptional()
  @IsString()
  price?: string | null

  @ApiPropertyOptional({ example: 1 })
  @Expose()
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number

  @ApiProperty({ example: false })
  @Expose()
  @IsBoolean()
  noindex!: boolean

  @ApiPropertyOptional({ example: 'Bali Travel Package | Qubic International Travel' })
  @Expose()
  @IsOptional()
  @IsString()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Discover Bali with our custom travel packages...' })
  @Expose()
  @IsOptional()
  @IsString()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/bali-seo.jpg' })
  @Expose()
  @IsOptional()
  @IsUrl()
  seoImage?: string | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  createdAt?: Date | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  updatedAt?: Date | null
}

/**
 * Public guide article response
 */
export class GuideArticlePublicDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  @IsUUID()
  id!: string

  @ApiProperty({ example: 'Schengen Visa Complete Guide' })
  @Expose()
  @IsString()
  title!: string

  @ApiProperty({ example: 'schengen-visa-guide' })
  @Expose()
  @IsString()
  slug!: string

  @ApiPropertyOptional({ example: 'Schengen Area' })
  @Expose()
  @IsOptional()
  @IsString()
  country?: string | null

  @ApiPropertyOptional({ example: 'Comprehensive guide to Schengen visa requirements...' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiProperty({ example: { sections: ['Requirements', 'Application Process', 'Tips', 'Common Mistakes'] } })
  @Expose()
  @IsOptional()
  content!: Record<string, unknown>

  @ApiProperty({ example: ['Valid passport (3+ months beyond stay)', 'Travel insurance (€30,000 minimum)'] })
  @Expose()
  @IsArray()
  @IsString({ each: true })
  requirements!: string[]

  @ApiProperty({ example: ['Determine which embassy to apply to', 'Gather all required documents'] })
  @Expose()
  @IsArray()
  @IsString({ each: true })
  steps!: string[]

  @ApiProperty({ example: [{ question: 'How long can I stay?', answer: 'Up to 90 days in any 180-day period.' }] })
  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Object)
  faqs!: Array<{ question: string; answer: string }>

  @ApiPropertyOptional({ example: 1 })
  @Expose()
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number

  @ApiProperty({ example: false })
  @Expose()
  @IsBoolean()
  noindex!: boolean

  @ApiPropertyOptional({ example: 'Schengen Visa Guide | Qubic International Travel' })
  @Expose()
  @IsOptional()
  @IsString()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Complete guide to Schengen visa requirements, application process, and tips.' })
  @Expose()
  @IsOptional()
  @IsString()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/schengen-seo.jpg' })
  @Expose()
  @IsOptional()
  @IsUrl()
  seoImage?: string | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  createdAt?: Date | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  updatedAt?: Date | null
}

/**
 * Public content page response
 */
export class ContentPagePublicDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  @IsUUID()
  id!: string

  @ApiProperty({ example: 'About Us' })
  @Expose()
  @IsString()
  title!: string

  @ApiProperty({ example: 'about-us' })
  @Expose()
  @IsString()
  slug!: string

  @ApiPropertyOptional({ example: 'Learn about our mission and team.' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiProperty({ example: { sections: [{ type: 'heading', content: 'Our Mission' }] } })
  @Expose()
  @IsOptional()
  content!: Record<string, unknown>

  @ApiPropertyOptional({ example: 1 })
  @Expose()
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number

  @ApiProperty({ example: false })
  @Expose()
  @IsBoolean()
  noindex!: boolean

  @ApiPropertyOptional({ example: 'About Qubic International Travel' })
  @Expose()
  @IsOptional()
  @IsString()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Learn about Qubic International Travel - your trusted partner...' })
  @Expose()
  @IsOptional()
  @IsString()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/about-seo.jpg' })
  @Expose()
  @IsOptional()
  @IsUrl()
  seoImage?: string | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  createdAt?: Date | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  updatedAt?: Date | null
}

/**
 * Public FAQ response
 */
export class FaqPublicDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  @IsUUID()
  id!: string

  @ApiProperty({ example: 'How long does visa processing take?' })
  @Expose()
  @IsString()
  question!: string

  @ApiProperty({ example: 'Processing times vary by country and visa type...' })
  @Expose()
  @IsString()
  answer!: string

  @ApiPropertyOptional({ example: 1 })
  @Expose()
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  createdAt?: Date | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  updatedAt?: Date | null
}

/**
 * Public testimonial response
 */
export class TestimonialPublicDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  @IsUUID()
  id!: string

  @ApiProperty({ example: 'Sarah Mitchell' })
  @Expose()
  @IsString()
  name!: string

  @ApiPropertyOptional({ example: 'Frequent Business Traveler' })
  @Expose()
  @IsOptional()
  @IsString()
  role?: string | null

  @ApiProperty({ example: 'Qubic made my business visa process seamless...' })
  @Expose()
  @IsString()
  text!: string

  @ApiPropertyOptional({ example: 'https://example.com/sarah.jpg' })
  @Expose()
  @IsOptional()
  @IsUrl()
  imageUrl?: string | null

  @ApiProperty({ example: 5, minimum: 1, maximum: 5 })
  @Expose()
  @IsInt()
  @Min(1)
  @Max(5)
  rating!: number

  @ApiPropertyOptional({ example: 1 })
  @Expose()
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  createdAt?: Date | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  updatedAt?: Date | null
}
