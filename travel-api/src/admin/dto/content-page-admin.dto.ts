import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsUrl, Length } from 'class-validator'
import { AdminSeoFieldsDto } from './admin-common.dto'

export class CreateContentPageDto {
  @ApiProperty({ description: 'Page title', maxLength: 200 })
  @Expose()
  @IsString()
  @Length(1, 200)
  title!: string

  @ApiProperty({ description: 'URL slug (lowercase, hyphen-separated)', maxLength: 220 })
  @Expose()
  @IsString()
  @Length(1, 220)
  slug!: string

  @ApiPropertyOptional({ description: 'Brief description' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiProperty({ description: 'Flexible content JSON', example: { sections: [{ type: 'heading', content: 'Our Mission' }] } })
  @Expose()
  @IsOptional()
  content?: Record<string, unknown>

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

export class UpdateContentPageDto {
  @ApiPropertyOptional({ description: 'Page title', maxLength: 200 })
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

  @ApiPropertyOptional({ description: 'Description' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiPropertyOptional({ description: 'Flexible content JSON' })
  @Expose()
  @IsOptional()
  content?: Record<string, unknown>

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

export class ContentPageAdminDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  id!: string

  @ApiProperty({ example: 'About Us' })
  @Expose()
  title!: string

  @ApiProperty({ example: 'about-us' })
  @Expose()
  slug!: string

  @ApiPropertyOptional({ example: 'Learn about our mission and team.' })
  @Expose()
  description?: string | null

  @ApiProperty({ example: { sections: [{ type: 'heading', content: 'Our Mission' }] } })
  @Expose()
  content!: Record<string, unknown>

  @ApiProperty({ example: 1 })
  @Expose()
  order!: number

  @ApiProperty({ example: true })
  @Expose()
  published!: boolean

  @ApiProperty({ example: false })
  @Expose()
  noindex!: boolean

  @ApiPropertyOptional({ example: 'About Qubic International Travel' })
  @Expose()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Learn about Qubic International Travel...' })
  @Expose()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/about-seo.jpg' })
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