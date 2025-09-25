// rating-summary.model.ts
import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { RatingModel } from '@app/prisma';

@ObjectType()
export class RatingSummary {
  @Field(() => Float)
  averageRating: number;

  @Field(() => Float)
  totalRatings: number;

  @Field(() => [RatingModel])
  ratings: RatingModel[];
}
