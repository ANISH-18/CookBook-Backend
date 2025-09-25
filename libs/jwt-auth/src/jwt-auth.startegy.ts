// src/auth/strategies/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserRepository } from '@app/prisma'; 

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private readonly userRepo: UserRepository) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'changeme',
    });
  }

  // payload is what you signed in token (e.g. { sub, email })
  // returning value becomes req.user
  async validate(payload: any) {
    // Optionally fetch user from DB to ensure still exists
    const user = await this.userRepo.findById?.(payload.sub) ?? null;
    if (!user) {
      // user removed or not found
      throw new UnauthorizedException('Invalid token: user not found');
    }

    // return minimal user info (available on req.user)
    return { id: payload.sub, email: payload.email };
  }
}
