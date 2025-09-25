import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { RatingService } from './rating.service';
import { RatingSummary } from './dto/rating-summary.dto';
import { UseGuards } from '@nestjs/common';
import { CurrentUser, GqlAuthGuard } from '@app/jwt-auth';
import { RatingModel } from '@app/prisma';
import { CreateRatingInput } from './dto/create-rating.dto';
import { RatingResponse } from './dto/rating.response';

@Resolver()
export class RatingResolver {
  constructor(private readonly ratingService: RatingService) {}

  @UseGuards(GqlAuthGuard)
  @Query(() => RatingSummary, { name: 'getRatings' })
  async getRatingByRecipe(@Args('recipeId') recipeId: number) {
    return this.ratingService.getRatingRecipe(recipeId);
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(() => RatingResponse, { name: 'submitRating'})
  async rateRecipe(
    @Args('input') input: CreateRatingInput,
    @CurrentUser() user: any,
  ) {
    return this.ratingService.rateRecipe(input, user)
  }
}
