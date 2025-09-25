import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { RecipeService } from './recipe.service';
import { CreateRecipeInput } from './dto/create-recipe.input';
import { UpdateRecipeInput } from './dto/update-recipe.input';
import { PrismaService, Recipe } from '@app/prisma';
import { Logger, UseGuards } from '@nestjs/common';
import { CurrentUser, GqlAuthGuard } from '@app/jwt-auth';
import { CreateRecipeResponse } from './dto/create-recipe.response';
import { GetRecipeInputId } from './dto/get-all-recipe.dto';
import { UpdateRecipeResponse } from './dto/update-recipe.response';
import { DeleteRecipeResponse } from './dto/delete-recipe.response';

@Resolver(() => Recipe)
export class RecipeResolver {
  constructor(private readonly recipeService: RecipeService, private readonly prisma : PrismaService) {}


  @UseGuards(GqlAuthGuard)
  @Mutation(()=> Recipe, {name: 'createRecipe'})
  async createRecipe(@Args('data') data: CreateRecipeInput, @CurrentUser() user: any){
    Logger.log("Create Reci[pe")
    return this.recipeService.createRecipe(data, user)
  }
 

  @UseGuards(GqlAuthGuard)
  @Query(()=> Recipe, {name: 'getRecipe'})
  async getRecipeById(@Args('data') data: GetRecipeInputId ){
    return this.recipeService.getRecipeById(data)
  }


  @UseGuards(GqlAuthGuard)
  @Query(()=> [Recipe], {name: 'getAllRecipes'})
  async getAllRecipes(){
    return this.recipeService.getAllRecipesList();
  }


  @UseGuards(GqlAuthGuard)
  @Mutation(()=> UpdateRecipeResponse, {name: 'updateRecipe'})
  async updateRecipe(@Args('data') data: UpdateRecipeInput, @CurrentUser() user: any){
    return this.recipeService.updateRecipe(data, user)
  }

  @UseGuards(GqlAuthGuard)
  @Mutation(()=> DeleteRecipeResponse, {name: 'deleteRecipe'})
  async deleteRecipe(@Args('id') id: number, @CurrentUser() user: any){
    return this.recipeService.deleteRecipe(id, user)
  }
}
