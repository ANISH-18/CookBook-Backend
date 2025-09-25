import {
  Injectable,
  Logger,
  NotAcceptableException,
  NotFoundException,
} from '@nestjs/common';
import { CreateRatingInput } from './dto/create-rating.dto';
import { RatingRepository, RecipeRepository } from '@app/prisma';
import { PubSubService } from '@app/redis';
import { EVENTS } from '@app/helpers';

@Injectable()
export class RatingService {
  constructor(
    private readonly ratingRepository: RatingRepository,
    private readonly recipeRepository: RecipeRepository,
    private readonly pubsubService: PubSubService,
  ) {}

  async rateRecipe(input: CreateRatingInput, user: any) {
    try {
      Logger.log('Rating Recipe start..');
      const rate = await this.ratingRepository.createRating(
        input.recipeId,
        user.id,
        input.rating,
      );

      if (!rate) {
        throw new NotAcceptableException('Error while Rating');
      }

      //Publish RealTime Event
      await this.pubsubService.getPubSub().publish(EVENTS.NEW_RATING, {
        newRating: {
          recipeId: input.recipeId,
          userId: user.id,
          rating: input.rating,
        },
      });

      //Activity Feed
      await this.pubsubService.getPubSub().publish(EVENTS.ACTIVITY_FEED, {
        activityFeed: {
          type: 'RATING',
          recipeId: input.recipeId,
          userId: user.id,
          rating: input.rating,
        },
      });

      return {
        message: 'Rating Submitted Successfully',
      };

      Logger.log('Rating Recipe Complete');
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }

  async getRatingRecipe(recipeId: number) {
    try {
      Logger.log('RecipeId', recipeId);
      const checkRecipe = await this.recipeRepository.findRecipeById(recipeId);
      Logger.log('check', checkRecipe);
      if (!checkRecipe) {
        throw new NotFoundException('Recipe Not Found');
      }

      //If recipe exists get Ratings of Recipe
      const rating = await this.ratingRepository.findByRecipe(recipeId);

      if (rating.length === 0) {
        throw new NotFoundException('No Ratings for Recipe');
      }

      const averageRating = await this.ratingRepository.averageRating(recipeId);

      Logger.log('Rating', rating);

      return {
        averageRating,
        totalRatings: rating.length,
        ratings: rating,
      };

      // return rating;
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }
}
