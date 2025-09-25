import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserFollowService } from './user-follow.service';
import { UseGuards } from '@nestjs/common';
import { CurrentUser, GqlAuthGuard } from '@app/jwt-auth';
import { FollowModel } from '@app/prisma';
import { FollowUserInput } from './dto/follow-user.input';
import { FollowResponse } from './dto/follow-user.response';

@Resolver()
export class UserFollowResolver {
  constructor(private readonly userFollowService: UserFollowService) {}


  @UseGuards(GqlAuthGuard)
  @Mutation(()=> FollowResponse, { name: 'followUser'})
  async followuser(@Args('input') input: FollowUserInput, @CurrentUser() user: any ){
    return this.userFollowService.followUser(input, user)
  }


  @UseGuards(GqlAuthGuard)
  @Query(() => [FollowModel], {name: 'getFollowers'})
    async getUserFollowers(@CurrentUser() user: any, @Args('userId') data: number){
      return this.userFollowService.getFollowers(user, data)
    }


   @UseGuards(GqlAuthGuard)
   @Query(()=> [FollowModel], {name: 'getFollowing'})
   async getuserFollowing(@CurrentUser() user: any, @Args('userId') data: number ){
    return this.userFollowService.getFollowing(user, data);
   }
}
