import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/users/dtos/create-user.dto';
import { User } from 'src/users/entities/user.entity';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { LoginDto } from './dtos/login.dto';
import { LoginResponseDto } from './dtos/login-response.dto';
import { UserOutputDto } from './dtos/user-output.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() CreateUserDto: CreateUserDto): Promise<BaseResponseDto<UserOutputDto>>{
    return this.authService.register(CreateUserDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto): Promise<BaseResponseDto<LoginResponseDto>>{
    return this.authService.login(loginDto);
  }
}
