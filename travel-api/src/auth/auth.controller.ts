import { Controller, Post, Get, Body, HttpCode, HttpStatus, UseGuards, Req, Res } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiCookieAuth } from '@nestjs/swagger'
import { Request, Response } from 'express'
import { Throttle, ThrottlerGuard } from '@nestjs/throttler'
import { AuthService } from './auth.service'
import { AdminLoginDto, AdminLoginResponseDto, CurrentAdminDto } from './dto/auth.dto'
import { JwtAuthGuard } from './guard/jwt-auth.guard'
import { CurrentAdmin } from './decorator/current-admin.decorator'
import { ConfigService } from '@nestjs/config'

/**
 * Admin authentication controller.
 * Handles login, logout, and current user endpoints.
 * Uses secure httpOnly cookies for token storage.
 */
@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Admin login endpoint.
   * Verifies credentials, generates JWT, and sets secure httpOnly cookie.
   * Rate limited to prevent brute force.
   */
  @Post('login')
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 5, ttl: 900000 } }) // 5 attempts per 15 minutes
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin login - returns JWT in secure httpOnly cookie' })
  @ApiResponse({ status: 200, description: 'Login successful', type: AdminLoginResponseDto })
  @ApiResponse({ status: 401, description: 'Invalid credentials or inactive account' })
  @ApiResponse({ status: 429, description: 'Too many login attempts' })
  async login(
    @Body() dto: AdminLoginDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AdminLoginResponseDto> {
    const admin = await this.authService.validateAdmin(dto.email, dto.password)
    const { accessToken, expiresIn } = this.authService.generateToken(admin)

    // Set secure httpOnly cookie
    this.setAuthCookie(res, accessToken)

    return {
      email: admin.email,
      name: admin.name,
      role: admin.role,
      lastLoginAt: admin.lastLoginAt,
    }
  }

  /**
   * Admin logout endpoint.
   * Clears the authentication cookie.
   */
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Admin logout - clears authentication cookie' })
  @ApiResponse({ status: 200, description: 'Logged out successfully' })
  @ApiCookieAuth('admin_session')
  async logout(@Res({ passthrough: true }) res: Response): Promise<{ message: string }> {
    this.clearAuthCookie(res)
    return { message: 'Logged out successfully' }
  }

  /**
   * Get current authenticated admin user.
   * Returns user info from JWT token in cookie.
   */
  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get current authenticated admin user' })
  @ApiResponse({ status: 200, description: 'Current admin user', type: CurrentAdminDto })
  @ApiResponse({ status: 401, description: 'Not authenticated' })
  @ApiCookieAuth('admin_session')
  async me(@CurrentAdmin() admin: any): Promise<CurrentAdminDto> {
    return {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
      isActive: admin.isActive,
      lastLoginAt: admin.lastLoginAt,
    }
  }

  /**
   * Set secure httpOnly authentication cookie.
   */
  private setAuthCookie(res: Response, token: string): void {
    const isProduction = process.env.NODE_ENV === 'production'
    const cookieName = this.configService.get<string>('auth.cookieName', 'admin_session')
    const cookieDomain = this.configService.get<string>('auth.cookieDomain')

    res.cookie(cookieName, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      domain: cookieDomain || undefined,
      path: '/',
    })
  }

  /**
   * Clear authentication cookie.
   */
  private clearAuthCookie(res: Response): void {
    const cookieName = this.configService.get<string>('auth.cookieName', 'admin_session')
    const cookieDomain = this.configService.get<string>('auth.cookieDomain')

    res.clearCookie(cookieName, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      domain: cookieDomain || undefined,
      path: '/',
    })
  }
}