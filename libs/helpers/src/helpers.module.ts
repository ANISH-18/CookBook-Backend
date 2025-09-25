import { Module } from '@nestjs/common';
import { HelpersService } from './helpers.service';
import { AuthHelper } from './auth.helper';

@Module({
  providers: [HelpersService, AuthHelper],
  exports: [HelpersService, AuthHelper],
})
export class HelpersModule {}
