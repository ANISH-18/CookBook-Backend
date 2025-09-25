import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { RedisPubSub } from 'graphql-redis-subscriptions';
import Redis from 'ioredis';

@Injectable()
export class PubSubService implements OnModuleDestroy {
  private readonly logger = new Logger(PubSubService.name);
  private pubsub: RedisPubSub;
  private publisher: Redis;
  private subscriber: Redis;

  constructor() {
    const options = {
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379', 10),
      retryStrategy: (times: number) => Math.min(times * 50, 2000),
    };

    this.publisher = new Redis(options);
    this.subscriber = new Redis(options);

    this.pubsub = new RedisPubSub({
      publisher: this.publisher,
      subscriber: this.subscriber,
    });

    // ioredis events
    this.publisher.on('ready', () => this.logger.log('✅ Redis Publisher ready'));
    this.subscriber.on('ready', () => this.logger.log('✅ Redis Subscriber ready'));

    this.publisher.on('connect', () => this.logger.log('Publisher socket connected'));
    this.subscriber.on('connect', () => this.logger.log('Subscriber socket connected'));

    this.publisher.on('error', (err) => this.logger.error('Publisher error', err));
    this.subscriber.on('error', (err) => this.logger.error('Subscriber error', err));
  }

  getPubSub(): RedisPubSub {
    return this.pubsub;
  }

  async onModuleDestroy() {
    await this.publisher.quit();
    await this.subscriber.quit();
    this.logger.log('❌ Redis Pub/Sub connections closed');
  }
}
