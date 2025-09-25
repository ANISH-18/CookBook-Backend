import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class CommentEvent {
  @Field(() => Int)
  recipeId: number;

  @Field(() => Int)
  userId: number;

  @Field()
  comment: string;
}

@ObjectType()
export class RatingEvent {
  @Field(() => Int)
  recipeId: number;

  @Field(() => Int)
  userId: number;

  @Field(() => Int)
  rating: number;
}

@ObjectType()
export class RecipeEvent {
  @Field(() => Int)
  recipeId: number;

  @Field(() => Int)
  userId: number;

  @Field()
  title: string;
}

@ObjectType()
export class ActivityEvent {
  @Field()
  type: string; 

  @Field(() => Int)
  recipeId: number;

  @Field(() => Int)
  userId: number;

  @Field({ nullable: true })
  comment?: string;

  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  rating?: number;
}
