import { InputType, Field, Int } from '@nestjs/graphql';
import { IsNotEmpty, Min } from 'class-validator';

@InputType()
export class InstructionInput {
  @Field(() => Int)
  @Min(1)
  stepNumber: number;

  @Field()
  @IsNotEmpty()
  description: string;
}
