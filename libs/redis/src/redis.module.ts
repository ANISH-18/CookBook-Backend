import { Module } from '@nestjs/common';
import { RedisService } from './redis.service';
import { PubSubService } from './pubsub.service';

@Module({
  providers: [RedisService, PubSubService],
  exports: [RedisService, PubSubService],
})
export class RedisModule {}
