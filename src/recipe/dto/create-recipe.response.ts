import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class CreateRecipeResponse {
  @Field()
  message: string;

}
