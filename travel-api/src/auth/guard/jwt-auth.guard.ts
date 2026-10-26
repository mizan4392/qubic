import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

/**
 * Guard for JWT-authenticated admin routes.
 * Extracts and validates JWT from httpOnly cookie.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('admin-jwt') {
  canActivate(context: ExecutionContext) {
    return super.canActivate(context)
  }

  handleRequest(err: Error | null, user: any, info: Error | null) {
    if (err || !user) {
      throw err || new UnauthorizedException('Authentication required')
    }
    return user
  }
}