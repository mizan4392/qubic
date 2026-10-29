import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsUrl, Length } from 'class-validator'
import { AdminSeoFieldsDto } from './admin-common.dto'

export class CreateGuideArticleDto {
  @ApiProperty({ description: 'Guide article title', maxLength: 200 })
  @Expose()
  @IsString()
  @Length(1, 200)
  title!: string

  @ApiProperty({ description: 'URL slug (lowercase, hyphen-separated)', maxLength: 220 })
  @Expose()
  @IsString()
  @Length(1, 220)
  slug!: string

  @ApiPropertyOptional({ description: 'Country/region', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 100)
  country?: string | null

  @ApiPropertyOptional({ description: 'Brief description' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiProperty({ description: 'Flexible content JSON', example: { sections: ['Requirements', 'Application Process'] } })
  @Expose()
  @IsOptional()
  content?: Record<string, unknown>

  @ApiProperty({ description: 'Requirements list', type: [String], example: ['Valid passport', 'Travel insurance'] })
  @Expose()
  @IsArray()
  @IsString({ each: true })
  requirements!: string[]

  @ApiProperty({ description: 'Application steps', type: [String], example: ['Gather documents', 'Book appointment'] })
  @Expose()
  @IsArray()
  @IsString({ each: true })
  steps!: string[]

  @ApiProperty({ description: 'FAQs', type: [Object], example: [{ question: 'How long?', answer: '90 days' }] })
  @Expose()
  @IsArray()
  faqs!: Array<{ question: string; answer: string }>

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

  @ApiPropertyOptional({ description: 'SEO fields' })
  @Expose()
  @IsOptional()
  @ValidateNested()
  @Type(() => AdminSeoFieldsDto)
  seo?: AdminSeoFieldsDto
}

export class UpdateGuideArticleDto {
  @ApiPropertyOptional({ description: 'Guide article title', maxLength: 200 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 200)
  title?: string

  @ApiPropertyOptional({ description: 'URL slug', maxLength: 220 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 220)
  slug?: string

  @ApiPropertyOptional({ description: 'Country/region', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 100)
  country?: string | null

  @ApiPropertyOptional({ description: 'Description' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiPropertyOptional({ description: 'Flexible content JSON' })
  @Expose()
  @IsOptional()
  content?: Record<string, unknown>

  @ApiPropertyOptional({ description: 'Requirements list', type: [String] })
  @Expose()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  requirements?: string[]

  @ApiPropertyOptional({ description: 'Steps', type: [String] })
  @Expose()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  steps?: string[]

  @ApiPropertyOptional({ description: 'FAQs', type: [Object] })
  @Expose()
  @IsOptional()
  @IsArray()
  faqs?: Array<{ question: string; answer: string }>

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

  @ApiPropertyOptional({ description: 'SEO fields' })
  @Expose()
  @IsOptional()
  @ValidateNested()
  @Type(() => AdminSeoFieldsDto)
  seo?: AdminSeoFieldsDto
}

export class GuideArticleAdminDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  id!: string

  @ApiProperty({ example: 'Schengen Visa Complete Guide' })
  @Expose()
  title!: string

  @ApiProperty({ example: 'schengen-visa-guide' })
  @Expose()
  slug!: string

  @ApiPropertyOptional({ example: 'Schengen Area' })
  @Expose()
  country?: string | null

  @ApiPropertyOptional({ example: 'Comprehensive guide to Schengen visa...' })
  @Expose()
  description?: string | null

  @ApiProperty({ example: { sections: ['Requirements', 'Application Process'] } })
  @Expose()
  content!: Record<string, unknown>

  @ApiProperty({ example: ['Valid passport', 'Travel insurance'] })
  @Expose()
  requirements!: string[]

  @ApiProperty({ example: ['Gather documents', 'Book appointment'] })
  @Expose()
  steps!: string[]

  @ApiProperty({ example: [{ question: 'How long?', answer: '90 days' }] })
  @Expose()
  faqs!: Array<{ question: string; answer: string }>

  @ApiProperty({ example: 1 })
  @Expose()
  order!: number

  @ApiProperty({ example: true })
  @Expose()
  published!: boolean

  @ApiProperty({ example: false })
  @Expose()
  noindex!: boolean

  @ApiPropertyOptional({ example: 'Schengen Visa Guide | Qubic International Travel' })
  @Expose()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Complete guide to Schengen visa...' })
  @Expose()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/seo.jpg' })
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