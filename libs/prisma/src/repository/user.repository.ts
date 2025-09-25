import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UserRepository {
  constructor(private prisma: PrismaService) {}

  async createUser(data: {
    email: string;
    password: string;
    fname?: string;
    lname?: string;
    bio?: string;
  }) {
    return this.prisma.user.create({data});
  }


 async checkEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async getAllUsers(){
    return this.prisma.user.findMany({
      where: { removed: false},
      select: {
        id_user: true,
        email: true,
        fname: true,
        lname: true,
        bio: true,
      },
      orderBy: { createdAt: 'desc' }
    })
  }

async findById(id: number) {
    return this.prisma.user.findUnique({
      where: { id_user: id },
      select: {
        id_user: true,
        email: true,
        fname: true,
        lname: true,
        bio: true,
      },
    });
  }


  async updateUser(id: number, data: {email?: string, fname?: string, lname?: string, bio?: string}){
    return this.prisma.user.update({
      where: {id_user: id},
      data
    })
  }
}
