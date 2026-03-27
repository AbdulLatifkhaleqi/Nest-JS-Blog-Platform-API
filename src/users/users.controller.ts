import { Body, Controller, Patch, Post } from '@nestjs/common';
import { CreateUserDto } from './dtos/create.user.dto';
import { LoginDto } from './dtos/login.dto';

@Controller('users')
export class UsersController {
  @Post('sign-up')
  public createUser(@Body() userData: CreateUserDto) {
    return;
  }

  @Post('login')
  public loginUser(@Body() loginData: LoginDto) {
    return;
  }

  @Patch()
  public updateUser() {
    return;
  }
}
