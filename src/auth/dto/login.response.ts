// apps/api/src/auth/dto/login.response.ts
import { ObjectType, Field } from '@nestjs/graphql';
import { UserPublic } from './user.public';


@ObjectType()
export class LoginResponse {
  @Field()
  message: string;

  @Field()
  token: string;

  @Field(() => UserPublic)
  user: UserPublic;
}
