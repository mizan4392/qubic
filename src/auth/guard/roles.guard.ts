import { CanActivate, ExecutionContext, ForbiddenException, Injectable, SetMetadata } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { AdminRole } from '../../entities/admin-user.entity'

export const ROLES_KEY = 'roles'

/**
 * Decorator to specify required roles for a route.
 * Usage: @Roles(AdminRole.ADMIN, AdminRole.EDITOR)
 */
export const Roles = (...roles: AdminRole[]) => SetMetadata(ROLES_KEY, roles)

/**
 * Guard to enforce role-based access control.
 * Must be used after JwtAuthGuard to have access to req.user.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<AdminRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ])

    if (!requiredRoles || requiredRoles.length === 0) {
      return true // No role restriction
    }

    const { user } = context.switchToHttp().getRequest()

    if (!user || !user.role) {
      return false
    }

    const hasRole = requiredRoles.some((role) => user.role === role)

    if (!hasRole) {
      throw new ForbiddenException('Insufficient permissions')
    }

    return true
  }
}

export { AdminRole }