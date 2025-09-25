import { AuthHelper } from '@app/helpers';
import { JwtAuthService } from '@app/jwt-auth';

import { UserRepository } from '@app/prisma';
import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly authHelper: AuthHelper,
    private readonly jwtHelper: JwtAuthService,
  ) {}

  async createUser(data: {
    email: string;
    password: string;
    fname?: string;
    lname?: string;
    bio?: string;
  }) {
    try {
      console.log('Data', data);

      //Hash the password

      const existingUser = await this.userRepository.checkEmail(data.email);
      if (existingUser) {
        throw new ConflictException('Email already exists');
      }

      data.password = await this.authHelper.encodePassword(data.password);

      Logger.log('Password', data.password);
      const saveUser = await this.userRepository.createUser({
        ...data,
        password: data.password,
      });

      if (!saveUser) {
        throw new InternalServerErrorException('Failed to create user');
      }

      return {
        message: 'User created successfully',
        user: {
          email: saveUser.email,
          fname: saveUser.fname,
          lname: saveUser.lname,
          bio: saveUser.bio,
        },
      };
    } catch (error) {
      throw error;
    }
  }

  async login(data: {email: string, password: string}) {
    try {
      Logger.log('Logging User');

      //check user email exists
      const user = await this.userRepository.checkEmail(data.email);
      if (!user) {
        throw new UnauthorizedException('Invalid credentials');
      }

      //check hashed password
      const isPasswordValid = await this.authHelper.isPasswordValid(
        data.password,
        user.password,
      );
      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid Password');

      }

      //create token
      const accessToken = await this.jwtHelper.generateAccessToken({
        id: user.id_user,
        email: user.email,
      });

      Logger.log('Access Token', accessToken);

      return {
        message: 'Loggin Successfull',
        token: accessToken,
        user: {
          email: user.email,
          fname: user.fname,
          lname: user.lname,
          bio: user.bio,
        },
      };
    } catch (error) {
      Logger.error(error.message);
      throw error; 
    }
  }
}
