import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CommentsService } from './comments.service';
import { UseGuards } from '@nestjs/common';
import { CurrentUser, GqlAuthGuard } from '@app/jwt-auth';
import { CreateCommentResponse } from './dto/create-comment.response.dto';
import { CreateCommentInput } from './dto/create-comment.dto';
import { CommentModel } from '@app/prisma';
import { GetCommentInput } from './dto/get-comment.dto';

@Resolver()
export class CommentsResolver {
  constructor(private readonly commentsService: CommentsService) {}


  @UseGuards(GqlAuthGuard)
  @Mutation(()=> CreateCommentResponse, {name: 'createComment'})
  async createComment(@Args('data') data: CreateCommentInput, @CurrentUser() user: any){
    return this.commentsService.createComment(data, user)
  }

  @UseGuards(GqlAuthGuard)
  @Query(()=> [CommentModel], {name: 'getComments'})
  async getComment(@Args('data') data: GetCommentInput ){
    return this.commentsService.getCommetsbyRecipe(data)
  }

}
