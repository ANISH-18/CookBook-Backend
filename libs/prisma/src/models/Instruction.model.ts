import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Instruction {
  @Field(() => Int)
  id_instruction: number;

  @Field(() => Int)
  stepNumber: number;

  @Field()
  description: string;
}
