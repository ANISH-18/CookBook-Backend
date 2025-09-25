import { Field, InputType, Int } from "@nestjs/graphql";
import { IsNotEmpty } from "class-validator";



@InputType()
export class CreateRatingInput {

    @Field(()=> Int)
    @IsNotEmpty()
    recipeId: number;

    @Field(()=> Int)
    @IsNotEmpty()
    rating: number;
}