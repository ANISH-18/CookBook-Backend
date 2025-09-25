import { Module } from '@nestjs/common';
import { JwtAuthService } from './jwt-auth.service';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt-auth.startegy';
import { GqlAuthGuard } from './graphql-auth.guard';
import { CurrentUser } from './current-user.decorator';

@Module({
  imports: [JwtModule.register({})],
  providers: [JwtAuthService,JwtStrategy, GqlAuthGuard],
  exports: [JwtAuthService, JwtStrategy,GqlAuthGuard],
})
export class JwtAuthModule {}
