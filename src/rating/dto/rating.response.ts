import { Field, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class RatingResponse {
  @Field()
  message: string;
}
