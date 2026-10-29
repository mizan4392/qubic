import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsUrl, Length } from 'class-validator'
import { AdminSeoFieldsDto } from './admin-common.dto'

/**
 * Service create DTO
 */
export class CreateServiceDto {
  @ApiProperty({ description: 'Service title', maxLength: 200 })
  @Expose()
  @IsString()
  @Length(1, 200)
  title!: string

  @ApiProperty({ description: 'URL slug (lowercase, hyphen-separated)', maxLength: 220 })
  @Expose()
  @IsString()
  @Length(1, 220)
  slug!: string

  @ApiPropertyOptional({ description: 'Service description' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiPropertyOptional({ description: 'Icon identifier', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 100)
  icon?: string | null

  @ApiPropertyOptional({ description: 'Display order', minimum: 0, default: 0 })
  @Expose()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  order?: number = 0

  @ApiPropertyOptional({ description: 'Publish status', default: false })
  @Expose()
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  published?: boolean = false

  @ApiPropertyOptional({ description: 'Exclude this page from search indexing', default: false })
  @Expose()
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  noindex?: boolean = false

  @ApiPropertyOptional({ description: 'Flexible content JSON', example: { processingTime: '5-15 business days', price: 'From $50' } })
  @Expose()
  @IsOptional()
  content?: Record<string, unknown>

  @ApiPropertyOptional({ description: 'SEO fields' })
  @Expose()
  @IsOptional()
  @ValidateNested()
  @Type(() => AdminSeoFieldsDto)
  seo?: AdminSeoFieldsDto
}

/**
 * Service update DTO
 */
export class UpdateServiceDto {
  @ApiPropertyOptional({ description: 'Service title', maxLength: 200 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 200)
  title?: string

  @ApiPropertyOptional({ description: 'URL slug (lowercase, hyphen-separated)', maxLength: 220 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 220)
  slug?: string

  @ApiPropertyOptional({ description: 'Service description' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiPropertyOptional({ description: 'Icon identifier', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 100)
  icon?: string | null

  @ApiPropertyOptional({ description: 'Display order', minimum: 0 })
  @Expose()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  order?: number

  @ApiPropertyOptional({ description: 'Publish status' })
  @Expose()
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  published?: boolean

  @ApiPropertyOptional({ description: 'Exclude this page from search indexing' })
  @Expose()
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  noindex?: boolean

  @ApiPropertyOptional({ description: 'Flexible content JSON' })
  @Expose()
  @IsOptional()
  content?: Record<string, unknown>

  @ApiPropertyOptional({ description: 'SEO fields' })
  @Expose()
  @IsOptional()
  @ValidateNested()
  @Type(() => AdminSeoFieldsDto)
  seo?: AdminSeoFieldsDto
}

/**
 * Service admin response DTO (includes all fields)
 */
export class ServiceAdminDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  id!: string

  @ApiProperty({ example: 'Tourist Visa Assistance' })
  @Expose()
  title!: string

  @ApiProperty({ example: 'tourist-visa-assistance' })
  @Expose()
  slug!: string

  @ApiPropertyOptional({ example: 'Complete support for tourist visa applications...' })
  @Expose()
  description?: string | null

  @ApiPropertyOptional({ example: 'passport' })
  @Expose()
  icon?: string | null

  @ApiProperty({ example: 1 })
  @Expose()
  order!: number

  @ApiProperty({ example: true })
  @Expose()
  published!: boolean

  @ApiProperty({ example: false })
  @Expose()
  noindex!: boolean

  @ApiProperty({ example: { processingTime: '5-15 business days', price: 'From $50' } })
  @Expose()
  content!: Record<string, unknown>

  @ApiPropertyOptional({ example: 'Tourist Visa Assistance | Qubic International Travel' })
  @Expose()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Expert tourist visa assistance...' })
  @Expose()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/seo-image.jpg' })
  @Expose()
  seoImage?: string | null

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