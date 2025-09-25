import { ObjectType, Field, Int } from '@nestjs/graphql';
import { UserModel } from './User.model';
import { Recipe } from './recipe.model';
import { UserPublic } from 'src/auth/dto/user.public';


@ObjectType()
export class RatingModel {
  @Field(() => Int)
  id_rating: number;

  @Field(() => Int)
  rating: number;

  @Field(() => UserPublic)
  user: UserPublic;

  @Field(() => Recipe)
  recipe: Recipe;
}
