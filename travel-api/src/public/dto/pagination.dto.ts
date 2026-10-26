import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsNumber, Min, Max, IsEnum, IsUUID, ValidateNested } from 'class-validator'

/**
 * Pagination query parameters
 */
export class PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Page number (1-based)', default: 1, minimum: 1 })
  @Expose()
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1

  @ApiPropertyOptional({ description: 'Items per page', default: 10, minimum: 1, maximum: 100 })
  @Expose()
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 10
}

/**
 * Paginated response wrapper
 */
export class PaginatedResponseDto<T> {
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

  @ApiProperty({ description: 'Items per page', example: 10 })
  @Expose()
  @Type(() => Number)
  limit!: number

  @ApiProperty({ description: 'Total number of pages', example: 10 })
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