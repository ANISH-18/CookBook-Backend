import { UserRepository } from '@app/prisma';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  async getAllUsers() {
    return this.userRepository.getAllUsers();
  }

  async getMyProfile(data: any) {
    try {
        Logger.log('data', data)
        //check User
        const user = await this.userRepository.findById(data.id);
        if(!user)
        {
            throw  new NotFoundException('User not found')
        }

        return user
    
    } catch (error) {
      Logger.log(error.message);
      throw error;
    }
  }


  async updateUser(currentUser: any, payload: any){
    try {
        Logger.log('Current User', currentUser)
        Logger.log('Payload', payload)
        const user = await this.userRepository.findById(currentUser.id);
        if(!user)
        {
            throw  new NotFoundException('User not found')
        }

        const updatedUser = await this.userRepository.updateUser(currentUser.id, payload)

        return updatedUser;
    } catch (error) {
        Logger.log(error.message)
        throw error;
    }
  }
}
