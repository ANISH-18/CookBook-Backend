import { InputType, Field, Int } from '@nestjs/graphql';
import { IsNotEmpty, Min, ValidateNested, ArrayNotEmpty, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { IngredientInput } from './ingredients.dto';
import { InstructionInput } from './instructions.input';

@InputType()
export class CreateRecipeInput {
  @Field()
  @IsNotEmpty()
  title: string;

  @Field({ nullable: true })
  @IsOptional()
  description?: string;

  @Field({ nullable: true })
  @IsOptional()
  cuisine?: string;

  @Field(() => Int, { nullable: true })
  @Min(0)
  prepTime?: number;

  @Field(() => Int, { nullable: true })
  @Min(0)
  cookTime?: number;

  @Field(() => Int, { nullable: true })
  @Min(1)
  servings?: number;

  @Field(() => [IngredientInput])
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => IngredientInput)
  ingredients: IngredientInput[];

  @Field(() => [InstructionInput])
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => InstructionInput)
  instructions: InstructionInput[];
}
