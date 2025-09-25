import { InputType, Field, Int, PartialType } from '@nestjs/graphql';
import { CreateRecipeInput } from './create-recipe.input';
import { IsInt, IsNotEmpty } from 'class-validator';

@InputType()
export class UpdateRecipeInput extends PartialType(CreateRecipeInput) {
  @Field(() => Int)
  @IsInt({ message: 'Recipe ID must be an integer' })
  @IsNotEmpty({ message: 'Recipe ID cannot be empty' })
  id: number;
}
