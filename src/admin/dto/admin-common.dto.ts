import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsUrl, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsEnum, IsUUID, IsIn, Length } from 'class-validator'

/**
 * Admin pagination query with sorting and filtering
 */
export class AdminPaginationQueryDto {
  @ApiPropertyOptional({ description: 'Page number (1-based)', default: 1, minimum: 1 })
  @Expose()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1

  @ApiPropertyOptional({ description: 'Items per page', default: 20, minimum: 1, maximum: 100 })
  @Expose()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20

  @ApiPropertyOptional({ description: 'Sort field', example: 'createdAt' })
  @Expose()
  @IsOptional()
  @IsString()
  sortBy?: string

  @ApiPropertyOptional({ description: 'Sort order', enum: ['ASC', 'DESC'], default: 'DESC' })
  @Expose()
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC'

  @ApiPropertyOptional({ description: 'Search query for title/name' })
  @Expose()
  @IsOptional()
  @IsString()
  search?: string

  @ApiPropertyOptional({ description: 'Filter by published status' })
  @Expose()
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  published?: boolean
}

/**
 * Admin paginated response wrapper
 */
export class AdminPaginatedResponseDto<T> {
  @ApiProperty({ type: [Object] })
  @Expose()
  @ValidateNested({ each: true })
  @Type(() => Object)
  items!: T[]

  @ApiProperty({ description: 'Total number of items', example: 100 })
  @Expose()
  @Type(() => Number)
  total!: number

  @ApiProperty({ description: 'Current page number', example: 1 })
  @Expose()
  @Type(() => Number)
  page!: number

  @ApiProperty({ description: 'Items per page', example: 20 })
  @Expose()
  @Type(() => Number)
  limit!: number

  @ApiProperty({ description: 'Total number of pages', example: 5 })
  @Expose()
  @Type(() => Number)
  totalPages!: number

  constructor(items: T[], total: number, page: number, limit: number) {
    this.items = items
    this.total = total
    this.page = page
    this.limit = limit
    this.totalPages = Math.ceil(total / limit)
  }
}

/**
 * Admin SEO fields DTO
 */
export class AdminSeoFieldsDto {
  @ApiPropertyOptional({ description: 'SEO title (max 200 chars)', maxLength: 200 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 200)
  seoTitle?: string | null

  @ApiPropertyOptional({ description: 'SEO description (max 500 chars)', maxLength: 500 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 500)
  seoDescription?: string | null

  @ApiPropertyOptional({ description: 'SEO image URL' })
  @Expose()
  @IsOptional()
  @IsUrl()
  seoImage?: string | null
}

/**
 * Slug validation DTO
 */
export class AdminSlugDto {
  @ApiProperty({ description: 'URL slug (lowercase, hyphen-separated)', maxLength: 220, pattern: '^[a-z0-9-]+$' })
  @Expose()
  @IsString()
  @Length(1, 220)
  @IsIn(['slug']) // validation happens in service with regex
  slug!: string
}