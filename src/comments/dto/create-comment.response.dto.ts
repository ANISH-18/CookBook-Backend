import {  Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CreateCommentResponse {

  @Field()
  message: string;
}
