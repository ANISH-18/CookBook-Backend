import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UserFollowRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(followerId: number, followingId: number) {
    Logger.log('followerId', followerId, 'followingId', followingId);
    return await this.prismaService.follow.create({
      data: { followerId: followerId, followingId: followingId },
    });
  }

  async findFollowers(followingId: number) {
    return this.prismaService.follow.findMany({
      where: { followingId: followingId },
      include: {
        follower: true, following: true
      },
    });
  }

  async findFollowing(followerId: number) {
    return this.prismaService.follow.findMany({
      where: { followerId: followerId },
      include: { following: true, follower: true },
    });
  }
}
