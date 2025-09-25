
import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class UserPublic {

  @Field()
  id_user: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  fname?: string;

  @Field({ nullable: true })
  lname?: string;

  @Field({ nullable: true })
  bio?: string;
}
