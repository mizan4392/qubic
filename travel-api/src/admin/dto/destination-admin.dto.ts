import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsUrl, Length } from 'class-validator'
import { AdminSeoFieldsDto } from './admin-common.dto'

export class CreateDestinationDto {
  @ApiProperty({ description: 'Destination title', maxLength: 200 })
  @Expose()
  @IsString()
  @Length(1, 200)
  title!: string

  @ApiProperty({ description: 'URL slug (lowercase, hyphen-separated)', maxLength: 220 })
  @Expose()
  @IsString()
  @Length(1, 220)
  slug!: string

  @ApiPropertyOptional({ description: 'Country name', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 100)
  country?: string | null

  @ApiPropertyOptional({ description: 'Destination description' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiPropertyOptional({ description: 'Image URL' })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 500)
  imageUrl?: string | null

  @ApiPropertyOptional({ description: 'Image description for accessibility and SEO', maxLength: 200 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 200)
  imageAlt?: string | null

  @ApiPropertyOptional({ description: 'Price range', maxLength: 50 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 50)
  price?: string | null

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

export class UpdateDestinationDto {
  @ApiPropertyOptional({ description: 'Destination title', maxLength: 200 })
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

  @ApiPropertyOptional({ description: 'Country name', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 100)
  country?: string | null

  @ApiPropertyOptional({ description: 'Destination description' })
  @Expose()
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiPropertyOptional({ description: 'Image URL' })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 500)
  imageUrl?: string | null

  @ApiPropertyOptional({ description: 'Image description for accessibility and SEO', maxLength: 200 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 200)
  imageAlt?: string | null

  @ApiPropertyOptional({ description: 'Price range', maxLength: 50 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 50)
  price?: string | null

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

export class DestinationAdminDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  id!: string

  @ApiProperty({ example: 'Bali, Indonesia' })
  @Expose()
  title!: string

  @ApiProperty({ example: 'bali-indonesia' })
  @Expose()
  slug!: string

  @ApiPropertyOptional({ example: 'Indonesia' })
  @Expose()
  country?: string | null

  @ApiPropertyOptional({ example: 'Tropical paradise with temples...' })
  @Expose()
  description?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/bali.jpg' })
  @Expose()
  imageUrl?: string | null

  @ApiPropertyOptional({ example: 'A sunny beach in Bali' })
  @Expose()
  imageAlt?: string | null

  @ApiPropertyOptional({ example: '$899+' })
  @Expose()
  price?: string | null

  @ApiProperty({ example: 1 })
  @Expose()
  order!: number

  @ApiProperty({ example: true })
  @Expose()
  published!: boolean

  @ApiProperty({ example: false })
  @Expose()
  noindex!: boolean

  @ApiPropertyOptional({ example: 'Bali Travel Package | Qubic International Travel' })
  @Expose()
  seoTitle?: string | null

  @ApiPropertyOptional({ example: 'Discover Bali with our custom travel packages...' })
  @Expose()
  seoDescription?: string | null

  @ApiPropertyOptional({ example: 'https://example.com/bali-seo.jpg' })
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