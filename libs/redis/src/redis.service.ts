import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';
import { createClient, RedisClientType } from 'redis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private client: RedisClientType;
  private readonly logger = new Logger(RedisService.name);

  async onModuleInit() {
    const redisUrl = process.env.REDIS_URL;
    if (!redisUrl) {
      this.logger.error('❌ REDIS_URL is not set in .env file');
      throw new Error('REDIS_URL environment variable is required');
    }

    this.client = createClient({ url: redisUrl });

    this.client.on('error', (err) =>
      this.logger.error('Redis Client Error', err),
    );

    await this.client.connect();
    this.logger.log(` Connected to Redis at ${redisUrl}`);

    await this.client.set('bootstrap-check', 'ok');
    const value = await this.client.get('bootstrap-check');
    this.logger.log(`🔎 Redis bootstrap test value: ${value}`);
  }

  getClient(): RedisClientType {
    return this.client;
  }

  async onModuleDestroy() {
    if (this.client) {
      await this.client.disconnect();
      this.logger.log('❌ Disconnected from Redis');
    }
  }
}
