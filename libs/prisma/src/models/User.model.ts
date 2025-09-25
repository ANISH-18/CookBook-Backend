import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class UserModel {
  @Field(() => Int)
  id_user: number;

  @Field()
  email: string;

  @Field({ nullable: true })
  fname?: string;

  @Field({ nullable: true })
  lname?: string;

  @Field({ nullable: true })
  bio?: string;

  @Field()
  removed: boolean;

  @Field({ nullable: true })
  deletedAt?: Date;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
