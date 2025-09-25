import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserPublic } from 'src/auth/dto/user.public';
import { UsersService } from './users.service';
import { UseGuards } from '@nestjs/common';
import { CurrentUser, GqlAuthGuard } from '@app/jwt-auth';
import { UpdateUserInput } from './dto/update-user.input';
import { UserModel } from '@app/prisma';

@Resolver(()=> UserModel)
export class UsersResolver {

  constructor(private readonly userService: UsersService){}


  @Query(() => String)
  healthCheck(): string {
    return 'GraphQL API is running';
  }

  @Query(()=> [UserPublic], { name: 'getUsers' })
  async getAllUsers(){
    return await this.userService.getAllUsers();
  }


  @UseGuards(GqlAuthGuard)
  @Query(()=> UserPublic, {name: 'myProfile'})
  async getMyProfile(@CurrentUser() currentUser: any){
    return this.userService.getMyProfile(currentUser);
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(()=> UserPublic, {name: 'updateUser'})
  async updateUser(@CurrentUser() currentUser: any, @Args('payload') data: UpdateUserInput ){
    return this.userService.updateUser(currentUser, data)
  }

}
