import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class RecipeRepository {
  prisma: any;
  constructor(private readonly prismaService: PrismaService) {}

  async createRecipe(userId: number, data: any) {
    return this.prismaService.recipe.create({
      data: {
        title: data.title,
        description: data.description,
        cuisine: data.cuisine,
        prepTime: data.prepTime,
        cookTime: data.cookTime,
        servings: data.servings,
        user: { connect: { id_user: userId } },
      },
    });
  }


  async updateRecipe(id: number, data: any){
    return this.prismaService.recipe.update({
      where: {id_recipe: id},
      data: data
    })
  }



  async findRecipeById(id: number) {
    return await this.prismaService.recipe.findFirst({
      where: { id_recipe: id, removed: false } ,
      include: { ingredients: true, instructions: true, user: { select: { id_user: true, email: true, fname: true, lname: true, bio: true } } },
    });
  }


  async findAllRecipe(){
    return this.prismaService.recipe.findMany({
      include: {
        user: {
          select: {
            id_user: true,
            fname: true,
            lname: true,
            bio: true,
            email: true
          }
        },
        ingredients: true,
        instructions: true
      },
      where: {removed: false},
      orderBy: {createdAt: 'desc'}
    });
  }


  
  async softDelete(id: number){
    return this.prismaService.recipe.update({
      where: { id_recipe: id},
      data: {
        removed: true,
        deletedAt: new Date(),
      }
    })
  }
}
