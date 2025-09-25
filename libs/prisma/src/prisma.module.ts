import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { Models } from './models';
import { repository } from './repository';


@Global() 
@Module({
  providers: [PrismaService, ...Models, ...repository],
  exports: [PrismaService, ...Models, ...repository],
  imports: [],
})
export class PrismaModule {}
