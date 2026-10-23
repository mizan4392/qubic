import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsUrl, Length } from 'class-validator'
import { AdminSeoFieldsDto } from './admin-common.dto'

export class UpdateSiteSettingsDto {
  @ApiPropertyOptional({ description: 'Site name', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 100)
  siteName?: string

  @ApiPropertyOptional({ description: 'Tagline', maxLength: 200 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 200)
  tagline?: string

  @ApiPropertyOptional({ description: 'Logo URL' })
  @Expose()
  @IsOptional()
  @IsUrl()
  @Length(0, 500)
  logoUrl?: string | null

  @ApiPropertyOptional({ description: 'Phone number', maxLength: 50 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 50)
  phone?: string | null

  @ApiPropertyOptional({ description: 'WhatsApp number', maxLength: 50 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 50)
  whatsapp?: string | null

  @ApiPropertyOptional({ description: 'Contact email', maxLength: 255 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 255)
  email?: string | null

  @ApiPropertyOptional({ description: 'Address' })
  @Expose()
  @IsOptional()
  @IsString()
  address?: string | null

  @ApiPropertyOptional({ description: 'Business hours', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 100)
  hours?: string | null

  @ApiPropertyOptional({ description: 'Google Maps embed iframe' })
  @Expose()
  @IsOptional()
  @IsString()
  mapEmbed?: string | null

  @ApiPropertyOptional({ description: 'Social media links', example: { facebook: 'https://facebook.com/...', instagram: null } })
  @Expose()
  @IsOptional()
  socials?: Record<string, string | null>

  @ApiPropertyOptional({ description: 'Hero section title', maxLength: 200 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 200)
  heroTitle?: string

  @ApiPropertyOptional({ description: 'Hero section subtitle' })
  @Expose()
  @IsOptional()
  @IsString()
  heroSubtitle?: string | null

  @ApiPropertyOptional({ description: 'SEO fields' })
  @Expose()
  @IsOptional()
  @ValidateNested()
  @Type(() => AdminSeoFieldsDto)
  seo?: AdminSeoFieldsDto

  @ApiPropertyOptional({ description: 'Favicon URL' })
  @Expose()
  @IsOptional()
  @IsUrl()
  @Length(0, 500)
  faviconUrl?: string | null
}

export class SiteSettingsAdminDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  id!: string

  @ApiProperty({ example: 'Qubic International Travel' })
  @Expose()
  siteName!: string

  @ApiProperty({ example: 'Your trusted travel partner' })
  @Expose()
  tagline!: string

  @ApiPropertyOptional({ example: 'https://example.com/logo.png' })
  @Expose()
  logoUrl?: string | null

  @ApiPropertyOptional({ example: '+1 (555) 123-4567' })
  @Expose()
  phone?: string | null

  @ApiPropertyOptional({ example: '+1 (555) 123-4567' })
  @Expose()
  whatsapp?: string | null

  @ApiPropertyOptional({ example: 'info@example.com' })
  @Expose()
  email?: string | null

  @ApiPropertyOptional({ example: '123 Travel St, City, Country' })
  @Expose()
  address?: string | null

  @ApiPropertyOptional({ example: 'Mon-Fri 9am-6pm EST' })
  @Expose()
  hours?: string | null

  @ApiPropertyOptional({ example: '<iframe src="..."></iframe>' })
  @Expose()
  mapEmbed?: string | null

  @ApiProperty({ example: { facebook: 'https://facebook.com/...', instagram: 'https://instagram.com/...' } })
  @Expose()
  socials!: Record<string, string | null>

  @ApiProperty({ example: 'Your World, Simplified.' })
  @Expose()
  heroTitle!: string

  @ApiPropertyOptional({ example: 'Discover amazing destinations with confidence.' })
  @Expose()
  heroSubtitle?: string | null

  @ApiPropertyOptional({ example: 'Qubic International Travel | Visa & Travel Services' })
  @Expose()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Professional visa processing and travel planning services...' })
  @Expose()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/favicon.ico' })
  @Expose()
  faviconUrl?: string | null

  @ApiProperty({ example: '2026-10-24T00:46:26.077Z' })
  @Expose()
  createdAt!: Date

  @ApiProperty({ example: '2026-10-24T00:46:26.077Z' })
  @Expose()
  updatedAt!: Date

  @ApiPropertyOptional({ example: null })
  @Expose()
  deletedAt?: Date | null
}