// follow.model.ts
import { ObjectType, Field } from '@nestjs/graphql';
import { UserPublic } from 'src/auth/dto/user.public';


@ObjectType()
export class FollowModel {
  @Field(() => UserPublic)
  follower: UserPublic;

  @Field(() => UserPublic)
  following: UserPublic;

  @Field()
  createdAt: Date;
}
