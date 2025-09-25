// apps/api/src/auth/dto/register.response.ts
import { ObjectType, Field } from '@nestjs/graphql';

import { UserPublic } from './user.public';

@ObjectType()
export class RegisterResponse {
  @Field()
  message: string;

  @Field(() => UserPublic)
  user: UserPublic;
}
