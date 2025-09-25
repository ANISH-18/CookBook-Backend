import { RecipeRepository } from '@app/prisma';
import { CommentRepository } from '@app/prisma/repository/comment.repository';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateCommentInput } from './dto/create-comment.dto';
import { GetCommentInput } from './dto/get-comment.dto';
import { PubSubService } from '@app/redis';
import { EVENTS } from '@app/helpers';

@Injectable()
export class CommentsService {
  constructor(
    private readonly commentRepository: CommentRepository,
    private readonly recipeRepository: RecipeRepository,
    private readonly pubsubService: PubSubService,
  ) {}

  async createComment(input: CreateCommentInput, user: any) {
    try {
      Logger.log('Creating Comment');

      const checkRecipe = await this.recipeRepository.findRecipeById(
        input.recipeId,
      );

      if (!checkRecipe) {
        throw new NotFoundException("Recipe doesn't exists");
      }

      await this.commentRepository.create(input, user.id);

      await this.pubsubService.getPubSub().publish(EVENTS.NEW_COMMENT, {
        newComment: { recipeId: input.recipeId, userId: user.id, comment: input.commentText },
      });

      await this.pubsubService.getPubSub().publish(EVENTS.ACTIVITY_FEED, {
        activityFeed: {
          type: 'COMMENT',
          recipeId: input.recipeId, userId: user.id, comment: input.commentText
        },
      });

      return {
        message: 'Comment Successful',
      };
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }

  async getCommetsbyRecipe(data: GetCommentInput) {
    try {
      const checkRecipe = await this.recipeRepository.findRecipeById(
        data.recipeId,
      );

      if (!checkRecipe) {
        throw new NotFoundException("Recipe doesn't exists");
      }

      const getData = await this.commentRepository.findCommentByRecipe(
        data.recipeId,
      );

      return getData;
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }
}
