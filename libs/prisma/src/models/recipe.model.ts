import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Ingredient } from './Ingredients.model';
import { Instruction } from './Instruction.model';
import { UserPublic } from 'src/auth/dto/user.public';

@ObjectType()
export class Recipe {
  @Field(() => Int)
  id_recipe: number;

  @Field(() => Int) 
  userId: number;

  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  cuisine?: string;

  @Field(() => Int, { nullable: true })
  prepTime?: number;

  @Field(() => Int, { nullable: true })
  cookTime?: number;

  @Field(() => Int, { nullable: true })
  servings?: number;

  @Field(() => [Ingredient])
  ingredients: Ingredient[];

  @Field(() => [Instruction])
  instructions: Instruction[];

  @Field(() => UserPublic, { nullable: true })
  user?: UserPublic;
}
