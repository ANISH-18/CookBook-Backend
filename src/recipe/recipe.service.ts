import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { CreateRecipeInput } from './dto/create-recipe.input';
import { UpdateRecipeInput } from './dto/update-recipe.input';
import { RecipeRepository } from '@app/prisma/repository/recipe.repository';
import {
  IngredientRepository,
  InstructionRepository,
  PrismaService,
} from '@app/prisma';
import { GetRecipeInputId } from './dto/get-all-recipe.dto';
import { EVENTS } from '@app/helpers';
import { PubSubService } from '@app/redis';

@Injectable()
export class RecipeService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly recipeRepo: RecipeRepository,
    private readonly ingredientsReposiotry: IngredientRepository,
    private readonly instructionReposiotry: InstructionRepository,
    private readonly pubsubService: PubSubService,
  ) {}

  async createRecipe(data: CreateRecipeInput, user: any) {
    try {
      Logger.log('data', data);
      Logger.log('user', user);
      // Step 1: Create recipe
      const recipe = await this.recipeRepo.createRecipe(user.id, data);

      if (data.ingredients) {
        await this.ingredientsReposiotry.addIngredients(
          recipe.id_recipe,
          data.ingredients,
        );
      }

      if (data.instructions) {
        await this.instructionReposiotry.addInstructions(
          recipe.id_recipe,
          data.instructions,
        );
      }

      const recipeData = await this.recipeRepo.findRecipeById(recipe.id_recipe);

      if (!recipeData) {
        throw new NotFoundException(
          'Recipe could not be retrieved after creation',
        );
      }

      await this.pubsubService.getPubSub().publish(EVENTS.NEW_RECIPE, {
        newRecipe: {
          recipeId: recipeData.id_recipe,
          userId: recipeData.userId,
          title: recipeData.title,
          description: recipeData.description,
        },
      });

      // ✅ Push to activity feed
      await this.pubsubService.getPubSub().publish(EVENTS.ACTIVITY_FEED, {
        activityFeed: {
          type: 'RECIPE',
          recipeId: recipeData.id_recipe,
          userId: recipeData.userId,
          title: recipeData.title,
          description: recipeData.description,
        },
      });

      return recipeData;
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }

  async getRecipeById(data: GetRecipeInputId) {
    try {
      const getRecipe = await this.recipeRepo.findRecipeById(data.id);
      if (!getRecipe) {
        throw new NotFoundException('Recipe Not Found');
      }

      return getRecipe;
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }

  async getAllRecipesList() {
    try {
      const getData = await this.recipeRepo.findAllRecipe();
      if (!getData) {
        throw new NotFoundException('No Recipes');
      }
      return getData;
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }

  async updateRecipe(data: UpdateRecipeInput, user: any) {
    try {
      Logger.log('data', data);
      Logger.log('user', user);
      const checkRecipe = await this.recipeRepo.findRecipeById(data.id);

      if (!checkRecipe) {
        throw new NotFoundException('Recipe not found');
      }

      if (checkRecipe.userId !== user.id) {
        throw new ForbiddenException(
          'You are not allowed to update this recipe',
        );
      }

      const { id, instructions, ingredients, ...updateData } = data;

      Logger.log('Instruction', instructions, 'ingred', ingredients);
      const recipe = await this.recipeRepo.updateRecipe(
        checkRecipe.id_recipe,
        updateData,
      );

      if (ingredients) {
        Logger.log('updating ingredeints');
        await this.ingredientsReposiotry.updateIngredients(
          checkRecipe.id_recipe,
          ingredients,
        );
      }

      if (instructions) {
        Logger.log('updating instructions');
        await this.instructionReposiotry.updateInstructions(
          checkRecipe.id_recipe,
          instructions,
        );
      }

      return {
        message: 'Recipe updated successfully',
        recipeId: checkRecipe.id_recipe,
      };
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }

  async deleteRecipe(id: number, user: any) {
    try {
      Logger.log('Start Delete');
      const checkRecipe = await this.recipeRepo.findRecipeById(id);

      if (checkRecipe?.userId !== user.id) {
        throw new ForbiddenException(
          'You are not allowed to update this recipe',
        );
      }

      await this.recipeRepo.softDelete(id);

      Logger.log('Delete Complete');
      return {
        message: 'Recipe Deleted Successfully',
      };
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }
}
