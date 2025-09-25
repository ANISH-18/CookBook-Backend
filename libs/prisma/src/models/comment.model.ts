// comment.model.ts
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { UserPublic } from 'src/auth/dto/user.public';
import { Recipe } from './recipe.model';


@ObjectType()
export class CommentModel {
  @Field(() => Int)
  id_comment: number;

  @Field()
  commentText: string;

  @Field()
  createdAt: Date;

  @Field(() => UserPublic)
  user: UserPublic;

  @Field(() => Recipe)
  recipe: Recipe;
}
