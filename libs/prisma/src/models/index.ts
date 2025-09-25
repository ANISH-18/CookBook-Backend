import { UserModel } from "./User.model";
import { Ingredient } from "./Ingredients.model";
import { Instruction } from "./Instruction.model";
import { Recipe } from "./recipe.model";
import { RatingModel } from "./rating.model";
import { CommentModel } from "./comment.model";
import { FollowModel } from "./follow.model";

export const Models = [
    UserModel,
    Ingredient,
    Instruction,
    Recipe,
    RatingModel,
    CommentModel,
    FollowModel
]

export * from './User.model'
export * from './Instruction.model'
export * from './Ingredients.model'
export * from './recipe.model'
export * from './rating.model'
export * from './comment.model'
export * from './follow.model'