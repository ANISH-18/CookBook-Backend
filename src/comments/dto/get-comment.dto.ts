import { InputType, Field, Int } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class GetCommentInput {
  @Field(() => Int)
  @IsNotEmpty()
  recipeId: number;
}
