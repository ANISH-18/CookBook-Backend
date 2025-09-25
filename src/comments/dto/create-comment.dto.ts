import { InputType, Field, Int } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class CreateCommentInput {
  @Field(() => Int)
  @IsNotEmpty()
  recipeId: number;

  @Field()
  @IsNotEmpty()
  commentText: string;
}
