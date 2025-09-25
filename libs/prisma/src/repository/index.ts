import { UserRepository } from "./user.repository";
import { RecipeRepository } from "./recipe.repository";
import { IngredientRepository } from "./ingredients.repository";
import { InstructionRepository } from "./instruction.repository";
import { RatingRepository } from "./rating.repository";
import { CommentRepository } from "./comment.repository";
import { UserFollowRepository } from "./user-follow.repository";

export const repository = [
    UserRepository,
    RecipeRepository,
    IngredientRepository,
    InstructionRepository,
    RatingRepository,
    CommentRepository,
    UserFollowRepository
];

export * from './user.repository';
export * from './recipe.repository';
export * from './ingredients.repository';
export * from './instruction.repository';
export * from './rating.repository';
export * from './comment.repository';
export * from './user-follow.repository';