import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class DeleteRecipeResponse {
  @Field()
  message: string;
}
