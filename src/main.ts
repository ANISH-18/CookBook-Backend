import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import graphqlPlaygroundExpress from 'graphql-playground-middleware-express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.getHttpAdapter().get(
  '/playground',
  graphqlPlaygroundExpress({
    endpoint: '/graphql',
    subscriptionEndpoint: 'ws://localhost:3000/graphql', // ✅ add this
  }),
);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
