import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from "@nestjs/config";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Request } from "express";
import { AdminUser } from "../../entities/admin-user.entity";

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

function getSessionCookie(req: Request, cookieName: string): string | null {
  const parsedCookie = req.cookies?.[cookieName];
  if (typeof parsedCookie === "string") {
    return parsedCookie;
  }

  const cookiePrefix = `${cookieName}=`;
  const rawCookie = req.headers.cookie
    ?.split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(cookiePrefix));

  return rawCookie ? rawCookie.slice(cookiePrefix.length) : null;
}

/**
 * JWT strategy for admin session authentication.
 * Extracts token from httpOnly cookie and validates admin exists and is active.
 */
@Injectable()
export class AdminJwtStrategy extends PassportStrategy(Strategy, "admin-jwt") {
  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(AdminUser)
    private readonly adminUserRepo: Repository<AdminUser>,
  ) {
    const jwtSecret = configService.get<string>("auth.jwtSecret");
    const cookieName = configService.get<string>(
      "auth.cookieName",
      "admin_session",
    );

    if (!jwtSecret) {
      throw new Error("Missing required auth.jwtSecret configuration");
    }

    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => (req ? getSessionCookie(req, cookieName) : null),
      ]),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
      passReqToCallback: true,
    });
  }

  async validate(req: Request, payload: JwtPayload): Promise<any> {
    const admin = await this.adminUserRepo.findOne({
      where: { id: payload.sub },
    });

    if (!admin) {
      throw new UnauthorizedException("Admin user not found");
    }

    if (!admin.isActive) {
      throw new UnauthorizedException("Account is inactive");
    }

    return admin;
  }
}
