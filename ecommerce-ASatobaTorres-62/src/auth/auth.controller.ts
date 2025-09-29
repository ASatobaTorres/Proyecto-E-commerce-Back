import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto, LoginDTO } from 'src/users/dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  signIn(@Body() credentials: LoginDTO) {
    return this.authService.singIn(credentials);
  }
  @Post('/register')
  register(@Body() user: CreateUserDto) {
    return this.authService.register(user);
  }
}
