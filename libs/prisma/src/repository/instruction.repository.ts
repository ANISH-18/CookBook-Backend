import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class InstructionRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async addInstructions(recipeId: number, instructions: any) {
    Logger.log('RecipeId', recipeId, 'instructions', instructions);
    return this.prismaService.instruction.createMany({
      data: instructions.map((s) => ({
        recipeId: recipeId,
        stepNumber: s.stepNumber,
        description: s.description,
      })),
    });
  }

  async updateInstructions(recipeId: number, instructions: any[]) {
    if (!instructions || instructions.length === 0) return null;

    await this.prismaService.instruction.deleteMany({ where: { recipeId } });

    return this.prismaService.instruction.createMany({
      data: instructions.map((s) => ({
        recipeId,
        stepNumber: s.stepNumber,
        description: s.description,
      })),
    });
  }
}
