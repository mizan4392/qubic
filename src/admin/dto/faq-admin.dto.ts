import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { Expose, Type } from 'class-transformer'
import { IsString, IsOptional, IsBoolean, IsInt, Min, Max, IsArray, ValidateNested, IsUrl, Length } from 'class-validator'
import { AdminSeoFieldsDto } from './admin-common.dto'

export class CreateFaqDto {
  @ApiProperty({ description: 'FAQ question', maxLength: 500 })
  @Expose()
  @IsString()
  @Length(1, 500)
  question!: string

  @ApiProperty({ description: 'FAQ answer' })
  @Expose()
  @IsString()
  @Length(1, 5000)
  answer!: string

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

export class UpdateFaqDto {
  @ApiPropertyOptional({ description: 'FAQ question', maxLength: 500 })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 500)
  question?: string

  @ApiPropertyOptional({ description: 'FAQ answer' })
  @Expose()
  @IsOptional()
  @IsString()
  @Length(1, 5000)
  answer?: string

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

export class FaqAdminDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @Expose()
  id!: string

  @ApiProperty({ example: 'How long does visa processing take?' })
  @Expose()
  question!: string

  @ApiProperty({ example: 'Processing times vary by country...' })
  @Expose()
  answer!: string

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