import { createParamDecorator, ExecutionContext } from '@nestjs/common'

/**
 * Decorator to extract the current authenticated admin user.
 * Usage: @CurrentAdmin() admin: AdminUser
 *        @CurrentAdmin('email') email: string
 */
export const CurrentAdmin = createParamDecorator(
  (data: keyof any | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest()
    const user = request.user

    if (!user) {
      return undefined
    }

    return data ? user[data] : user
  },
)