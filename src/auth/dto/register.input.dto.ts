import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, MinLength, IsOptional } from 'class-validator';

@InputType()
export class RegisterInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @MinLength(6)
  password: string;

  @Field({ nullable: true })
  @IsOptional()
  fname?: string;

  @Field({ nullable: true })
  @IsOptional()
  lname?: string;

  @Field({ nullable: true })
  @IsOptional()
  bio?: string;
}
