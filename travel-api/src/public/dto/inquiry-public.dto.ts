import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Transform, Type } from 'class-transformer'
import { IsString, IsOptional, IsEmail, IsIn, IsUUID, Length, IsInt, Min, Max } from 'class-validator'

/**
 * Public inquiry creation request
 * Only accepts fields that a website visitor should submit
 */
export class CreateInquiryPublicDto {
  @ApiProperty({ example: 'John Doe', minLength: 1, maxLength: 100 })
  @Expose()
  @IsString()
  @Length(1, 100)
  @Transform(({ value }) => value?.trim())
  name!: string

  @ApiProperty({ example: 'john.doe@example.com' })
  @Expose()
  @IsEmail()
  @Transform(({ value }) => value?.trim().toLowerCase())
  email!: string

  @ApiPropertyOptional({ example: '+1 (555) 123-4567' })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 50)
  @Transform(({ value }) => value?.trim())
  phone?: string | null

  @ApiPropertyOptional({ example: 'tourist-visa-assistance' })
  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value, obj }) => value?.trim() || obj.subject?.trim())
  service?: string | null

  @ApiPropertyOptional({ example: 'Visa Help' })
  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value, obj }) => value?.trim() || obj.service?.trim())
  subject?: string | null

  @ApiPropertyOptional({ example: 'I would like to apply for a tourist visa for my family of 4...' })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 5000)
  @Transform(({ value }) => value?.trim())
  message?: string | null

  @ApiPropertyOptional({ example: 'JFK' })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 10)
  @Transform(({ value }) => value?.trim().toUpperCase())
  origin?: string | null

  @ApiPropertyOptional({ example: 'LHR' })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 10)
  @Transform(({ value }) => value?.trim().toUpperCase())
  destination?: string | null

  @ApiPropertyOptional({ example: '2026-12-01' })
  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  departureDate?: string | null

  @ApiPropertyOptional({ example: '2026-12-15' })
  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  returnDate?: string | null

  @ApiPropertyOptional({ example: 'flight-ticket' })
  @Expose()
  @IsOptional()
  @IsString()
  @IsIn(['contact', 'visa-assistance', 'flight-ticket'])
  @Transform(({ value }) => value?.trim())
  inquiryType?: string | null
}

/**
 * Public inquiry response (limited fields)
 * Does not expose internal status, timestamps, or contact tracking
 */
export class InquiryPublicDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  @IsUUID()
  id!: string

  @ApiProperty({ example: 'John Doe' })
  @Expose()
  @IsString()
  name!: string

  @ApiProperty({ example: 'john.doe@example.com' })
  @Expose()
  @IsEmail()
  email!: string

  @ApiPropertyOptional({ example: '+1 (555) 123-4567' })
  @Expose()
  @IsOptional()
  @IsString()
  phone?: string | null

  @ApiPropertyOptional({ example: 'Tourist Visa Assistance' })
  @Expose()
  @IsOptional()
  @IsString()
  service?: string | null

  @ApiPropertyOptional({ example: 'I would like to apply for a tourist visa...' })
  @Expose()
  @IsOptional()
  @IsString()
  message?: string | null

  @ApiPropertyOptional({ example: 'JFK' })
  @Expose()
  @IsOptional()
  @IsString()
  origin?: string | null

  @ApiPropertyOptional({ example: 'LHR' })
  @Expose()
  @IsOptional()
  @IsString()
  destination?: string | null

  @ApiPropertyOptional({ example: '2026-12-01' })
  @Expose()
  @IsOptional()
  @IsString()
  departureDate?: string | null

  @ApiPropertyOptional({ example: '2026-12-15' })
  @Expose()
  @IsOptional()
  @IsString()
  returnDate?: string | null

  @ApiPropertyOptional({ example: 'flight-ticket' })
  @Expose()
  @IsOptional()
  @IsString()
  inquiryType?: string | null

  @ApiProperty({ example: '2026-10-22T01:04:59.404Z' })
  @Expose()
  @IsOptional()
  createdAt?: Date | null
}