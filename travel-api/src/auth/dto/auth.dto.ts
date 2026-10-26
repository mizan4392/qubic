import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString, Length } from 'class-validator'

/**
 * Admin login request
 */
export class AdminLoginDto {
  @ApiProperty({ example: 'admin@example.com' })
  @IsEmail()
  email!: string

  @ApiProperty({ example: 'securePassword123', minLength: 8 })
  @IsString()
  @Length(8, 128)
  password!: string
}

/**
 * Admin login response
 */
export class AdminLoginResponseDto {
  @ApiProperty({ example: 'admin@example.com' })
  email!: string

  @ApiProperty({ example: 'John Admin' })
  name!: string | null

  @ApiProperty({ enum: ['admin', 'editor'], example: 'admin' })
  role!: string

  @ApiProperty({ example: '2026-10-23T19:30:00.000Z' })
  lastLoginAt!: Date | null
}

/**
 * Current authenticated admin user
 */
export class CurrentAdminDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  id!: string

  @ApiProperty({ example: 'admin@example.com' })
  email!: string

  @ApiProperty({ example: 'John Admin' })
  name!: string | null

  @ApiProperty({ enum: ['admin', 'editor'], example: 'admin' })
  role!: string

  @ApiProperty({ example: true })
  isActive!: boolean

  @ApiProperty({ example: '2026-10-23T19:30:00.000Z' })
  lastLoginAt!: Date | null
}