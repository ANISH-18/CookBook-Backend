import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateCommentInput } from 'src/comments/dto/create-comment.dto';

@Injectable()
export class CommentRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateCommentInput, userid: number) {
    return this.prismaService.comment.create({
      data: {
        recipeId: input.recipeId,
        commentText: input.commentText,
        userId: userid,
      },
    });
  }

  async findCommentByRecipe(recipeId: number) {
    return this.prismaService.comment.findMany({
      where: { recipeId: recipeId },
      include: {
        // recipe: {
        //   select: {
        //     id_recipe: true,
        //     title: true,
        //     description: true,
        //     cuisine: true,
        //   },
        // },
        user: {
          select: { id_user: true, email: true, fname: true, lname: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
