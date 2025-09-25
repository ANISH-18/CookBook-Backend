import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Ingredient {
  @Field(() => Int)
  id_ingredient: number;

  @Field()
  name: string;

  @Field()
  quantity: string;
}
