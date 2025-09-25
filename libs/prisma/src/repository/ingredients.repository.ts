import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class IngredientRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async addIngredients(recipeId: number, ingredients: any) {
    Logger.log('Recipe', recipeId, 'ingref', ingredients);
    return this.prismaService.ingredient.createMany({
      data: ingredients.map((i) => ({
        recipeId,
        name: i.name,
        quantity: i.quantity,
      })),
    });
  }

  async updateIngredients(recipeId: number, ingredients: any[]) {
    //delete older ingredients
    await this.prismaService.ingredient.deleteMany({ where: { recipeId } });

    return this.prismaService.ingredient.createMany({
      data: ingredients.map((i) => ({
        recipeId,
        name: i.name,
        quantity: i.quantity,
      })),
    });
  }
}
