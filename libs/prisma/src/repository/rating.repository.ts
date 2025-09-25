import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class RatingRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async createRating(recipeId: number, userId: number, rating: number) {
    return this.prismaService.rating.upsert({
      where: {
        recipeId_userId: { recipeId, userId },
      },
      update: { rating },
      create: { recipeId, userId, rating },
    });
  }


  async findByRecipe(recipeId: number){
    return this.prismaService.rating.findMany({
        where: {
            recipeId: recipeId
        },
        include: { user: { select: { id_user: true, email: true, fname: true, lname: true, bio: true } }, recipe: { select: { id_recipe: true, title: true, description: true}}}
    })
  }

  async averageRating(recipeId: number){
    const data = await this.prismaService.rating.aggregate({
      where: {
        recipeId: recipeId
      },
      _avg: { rating: true }
    })

    return data._avg.rating ?? 0;

  }
}
