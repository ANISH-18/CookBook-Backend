import { ForbiddenException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { FollowUserInput } from './dto/follow-user.input';
import { UserFollowRepository } from '@app/prisma/repository/user-follow.repository';
import { UserRepository } from '@app/prisma';

@Injectable()
export class UserFollowService {

    constructor(private readonly followRepository: UserFollowRepository, private readonly userRepository: UserRepository){}

    async followUser(input: FollowUserInput, user: any ){
        try{
            Logger.log('input', input, 'user', user)
            if(input.userId === user.id)
            {
                throw new ForbiddenException("You cannot follow yourself")
            }

            //Check user Exists
            const checkUser = await this.userRepository.findById(input.userId)

            if(!checkUser)
            {
                throw new NotFoundException("User Not Found")
            }

            await this.followRepository.create(input.userId, user.id);

            return {
                message: "User Followed Successfully"
            }
            
        } catch (error) {
            Logger.log(error.message)
            throw error
        }
    }


    async getFollowers(user: any, otherUser: number){
        try {
            let targetUser = user.id;

            if(otherUser)
            {
                const checkUser = await this.userRepository.findById(otherUser)
                if(checkUser)
                {
                    targetUser = otherUser
                }
            }

            const getData = await this.followRepository.findFollowers(targetUser)
            
            return getData;

        } catch (error) {
            Logger.log(error.message);
            throw error;
        }
    }

    async getFollowing(user: any, otherUser: number){
        try {
             let targetUser = user.id;

            if(otherUser)
            {
                const checkUser = await this.userRepository.findById(otherUser)
                if(checkUser)
                {
                    targetUser = otherUser
                }
            }
            
            const getData = await this.followRepository.findFollowing(targetUser)

            return getData;

        } catch (error) {
            Logger.log(error.message)
            throw error;
        }
    }
}
