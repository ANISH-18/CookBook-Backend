import { Module } from '@nestjs/common';

import { AppService } from './app.service';
import { PrismaModule } from '@app/prisma';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { GraphQLModule } from '@nestjs/graphql';
import { join } from 'path';
import { AuthResolver } from './auth/auth.resolver';
import { UsersResolver } from './users/users.resolver';
import { AuthService } from './auth/auth.service';
import { UsersService } from './users/users.service';
import { HelpersModule } from '@app/helpers';
import { JwtAuthModule } from '@app/jwt-auth';
import { ConfigModule } from '@nestjs/config';
import { RecipeResolver } from './recipe/recipe.resolver';
import { RecipeService } from './recipe/recipe.service';
import { RatingResolver } from './rating/rating.resolver';
import { RatingService } from './rating/rating.service';
import { CommentsService } from './comments/comments.service';
import { CommentsResolver } from './comments/comments.resolver';
import { UserFollowResolver } from './user-follow/user-follow.resolver';
import { UserFollowService } from './user-follow/user-follow.service';
import { RedisModule } from '@app/redis';
import { RealtimeResolver } from './realtime/realtime.resolver';





@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'), // Data first or Schema 
       subscriptions: {
        'graphql-ws': true, // enables WebSocket subscriptions
      },
      formatError: (error) => {
        const originalError = error.extensions?.originalError as any;

        // If it's a Nest HttpException, keep the structure you want
        if (originalError?.statusCode) {
          return {
            message: originalError.message,
            status: originalError.statusCode,
            error: originalError.error,
          };
        }

        // fallback (default GraphQL error)
        return {
          message: error.message,
          status: 500,
        };
      },
    }),
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    HelpersModule,
    JwtAuthModule,
    RedisModule
  ],
  // controllers: [ AuthResolver, UsersResolver ],
  providers: [AppService, AuthService, UsersService, AuthResolver, UsersResolver, RecipeResolver, RecipeService, RatingResolver, RatingService, CommentsService, CommentsResolver, UserFollowResolver, UserFollowService, RealtimeResolver],
})
export class AppModule {}
