import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class FollowResponse {

  @Field()
  message: string;
}
