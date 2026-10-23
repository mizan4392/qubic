import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsUrl, Length } from 'class-validator'
import { AdminSeoFieldsDto } from './admin-common.dto'

export class CreateTestimonialDto {
  @ApiProperty({ description: 'Testimonial author name', maxLength: 100 })
  @Expose()
  @IsString()
  @Length(1, 100)
  name!: string

  @ApiPropertyOptional({ description: 'Author role/title', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 100)
  role?: string | null

  @ApiProperty({ description: 'Testimonial text' })
  @Expose()
  @IsString()
  @Length(1, 2000)
  text!: string

  @ApiPropertyOptional({ description: 'Author image URL' })
  @Expose()
  @IsOptional()
  @IsUrl()
  @Length(0, 500)
  imageUrl?: string | null

  @ApiProperty({ description: 'Rating (1-5)', minimum: 1, maximum: 5, default: 5 })
  @Expose()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number = 5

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
}

export class UpdateTestimonialDto {
  @ApiPropertyOptional({ description: 'Testimonial author name', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 100)
  name?: string

  @ApiPropertyOptional({ description: 'Author role/title', maxLength: 100 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(0, 100)
  role?: string | null

  @ApiPropertyOptional({ description: 'Testimonial text' })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 2000)
  text?: string

  @ApiPropertyOptional({ description: 'Author image URL' })
  @Expose()
  @IsOptional()
  @IsUrl()
  @Length(0, 500)
  imageUrl?: string | null

  @ApiPropertyOptional({ description: 'Rating (1-5)', minimum: 1, maximum: 5 })
  @Expose()
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  rating?: number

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
}

export class TestimonialAdminDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  id!: string

  @ApiProperty({ example: 'Sarah Mitchell' })
  @Expose()
  name!: string

  @ApiPropertyOptional({ example: 'Frequent Business Traveler' })
  @Expose()
  role?: string | null

  @ApiProperty({ example: 'Qubic made my business visa process seamless...' })
  @Expose()
  text!: string

  @ApiPropertyOptional({ example: 'https://example.com/sarah.jpg' })
  @Expose()
  imageUrl?: string | null

  @ApiProperty({ example: 5, minimum: 1, maximum: 5 })
  @Expose()
  rating!: number

  @ApiProperty({ example: 1 })
  @Expose()
  order!: number

  @ApiProperty({ example: true })
  @Expose()
  published!: boolean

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