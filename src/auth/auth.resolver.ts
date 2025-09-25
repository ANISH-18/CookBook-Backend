import { UserModel } from '@app/prisma';
import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { RegisterInput } from './dto/register.input.dto';
import { LoginResponse } from './dto/login.response';
import { LoginInput } from './dto/login.input.dto';
import { RegisterResponse } from './dto/register.response';

@Resolver()
export class AuthResolver {

    constructor(private readonly authService: AuthService){}

    //Register User
    @Mutation(()=> RegisterResponse)
    async registerInput(@Args('data') data: RegisterInput){
        return this.authService.createUser(data)
    }

    @Mutation(() => LoginResponse)
    async loginUser(@Args('data') data: LoginInput){
        return this.authService.login(data)
    }
}
