import { InputType, Field, Int } from '@nestjs/graphql';
import { IsInt, IsNotEmpty } from 'class-validator';

@InputType()
export class GetRecipeInputId {
  @Field(() => Int)
  @IsInt({ message: 'Recipe ID must be an integer' })
  @IsNotEmpty({ message: 'Recipe ID cannot be empty' })
  id: number;
}
