import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from 'src/users/dtos/create-user.dto';
import { BaseResponseDto } from 'src/common/dtos/base-response.dto';
import { EmailExisteException } from 'src/common/exceptions/email-existe.exception';
import { LoginDto } from './dtos/login.dto';
import { LoginResponseDto } from './dtos/login-response.dto';
import { PayloadDto } from './dtos/payload.dto';
import { UserOutputDto } from './dtos/user-output.dto';

@Injectable()
export class AuthService {
  constructor(private userService: UsersService, private jwtService: JwtService){}

  async register(createUserDto: CreateUserDto): Promise<BaseResponseDto<UserOutputDto>>{
    const exists = await this.userService.findOneByEmail(createUserDto.email);
    if(exists){
      throw new EmailExisteException();
    }

    const salt_rounds = 10;
    const hashed_password = await bcrypt.hash(createUserDto.password, salt_rounds);
    const new_user = await this.userService.create({
      name: createUserDto.name, email: createUserDto.email, password: hashed_password
    });

    return {
      status: 201,
      message: 'Usuario creado con exito',
      data: {
        id: new_user.id,
        name: new_user.name,
        email: new_user.email
      }
    };
  }

  async login(loginDto: LoginDto): Promise<BaseResponseDto<LoginResponseDto>> {
    const user = await this.userService.findOneByEmail(loginDto.email);
    
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const validPassword = await bcrypt.compare(loginDto.password, user.password);
    
    if (!validPassword) {
      throw new UnauthorizedException('Credenciales inválidas');
    }  

    const payload: PayloadDto = {
      sub: user.id,
      email: user.email
    }
    const token = await this.jwtService.signAsync(payload);

    return {
      status: 200,
      message: 'Sesion iniciada con exito',
      data: {
        token: token,
        user: {
        id: user.id,
        name: user.name,
        email: user.email
        }
      }
    };
  }
}
