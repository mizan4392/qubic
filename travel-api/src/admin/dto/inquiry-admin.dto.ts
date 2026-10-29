import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsUrl, Length, IsIn, IsUUID } from 'class-validator'
import { InquiryStatus, InquirySource } from '../../entities/inquiry.entity'

export class UpdateInquiryDto {
  @ApiPropertyOptional({ description: 'Inquiry status', enum: InquiryStatus })
  @Expose()
  @IsOptional()
  @IsIn(Object.values(InquiryStatus))
  status?: InquiryStatus

  @ApiPropertyOptional({ description: 'Private internal admin notes', maxLength: 2000 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 2000)
  adminNotes?: string | null
}

export class InquiryAdminDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  id!: string

  @ApiProperty({ example: 'John Doe' })
  @Expose()
  name!: string

  @ApiProperty({ example: 'john.doe@example.com' })
  @Expose()
  email!: string

  @ApiPropertyOptional({ example: '+1 (555) 123-4567' })
  @Expose()
  phone?: string | null

  @ApiPropertyOptional({ example: 'tourist-visa-assistance' })
  @Expose()
  service?: string | null

  @ApiPropertyOptional({ example: 'JFK' })
  @Expose()
  origin?: string | null

  @ApiPropertyOptional({ example: 'LHR' })
  @Expose()
  destination?: string | null

  @ApiPropertyOptional({ example: '2026-12-01' })
  @Expose()
  departureDate?: string | null

  @ApiPropertyOptional({ example: '2026-12-15' })
  @Expose()
  returnDate?: string | null

  @ApiPropertyOptional({ example: 'flight-ticket' })
  @Expose()
  inquiryType?: string | null

  @ApiPropertyOptional({ example: 'I would like to apply for a tourist visa...' })
  @Expose()
  message?: string | null

  @ApiProperty({ enum: InquiryStatus, example: InquiryStatus.NEW })
  @Expose()
  status!: InquiryStatus

  @ApiProperty({ enum: InquirySource, example: InquirySource.WEBSITE })
  @Expose()
  source!: InquirySource

  @ApiPropertyOptional({ example: 'Contacted client via email on 2026-10-24' })
  @Expose()
  adminNotes?: string | null

  @ApiPropertyOptional({ example: '2026-10-24T10:30:00.000Z' })
  @Expose()
  contactedAt?: Date | null

  @ApiPropertyOptional({ example: '2026-10-24T15:00:00.000Z' })
  @Expose()
  closedAt?: Date | null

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

  @ApiPropertyOptional({ description: 'Search query for name/email' })
  @Expose()
  @IsOptional()
  @IsString()
  search?: string

  @ApiPropertyOptional({ description: 'Filter by status', enum: InquiryStatus })
  @Expose()
  @IsOptional()
  @IsIn(Object.values(InquiryStatus))
  status?: InquiryStatus

  @ApiPropertyOptional({ description: 'Filter by inquiry type', enum: ['contact', 'visa-assistance', 'flight-ticket'] })
  @Expose()
  @IsOptional()
  @IsIn(['contact', 'visa-assistance', 'flight-ticket'])
  inquiryType?: string
}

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