import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class UpdateRecipeResponse {
  @Field()
  message: string;

  @Field(() => Int, { nullable: true })
  recipeId?: number;
}