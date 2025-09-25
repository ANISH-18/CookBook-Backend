// dto/follow-user.input.ts
import { InputType, Field, Int } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class FollowUserInput {
  @Field(() => Int)
  @IsNotEmpty()
  userId: number; // the person to follow/unfollow
}
