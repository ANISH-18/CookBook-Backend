import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class JwtAuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  generateAccessToken(data: { id: number; email: string }) {
    return this.jwtService.signAsync(
      {
        sub: data.id,
        email: data.email,
      },
      {
        secret: this.configService.get<string>('JWT_SECRET'),
        expiresIn: '24h'
      },
    );
  }
}
