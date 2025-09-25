// apps/api/src/users/dto/auth.payload.ts
import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class AuthPayload {
  @Field()
  accessToken: string;
}
