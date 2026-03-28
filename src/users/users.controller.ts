import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create.user.dto';
import { LoginDto } from './dtos/login.dto';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dtos/update.user.dto';
import { JwtAuthGuard } from 'src/guards/jwtAuth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('sign-up')
  public createUser(@Body() userData: CreateUserDto) {
    return this.usersService.createUser(userData);
  }

  @Post('login')
  public loginUser(@Body() loginData: LoginDto) {
    return this.usersService.loginUser(loginData);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('')
  public updateUser(@Body() userData: UpdateUserDto, @Req() req: any) {
    const userId = req.user.id;
    return this.usersService.updateuser(userId, userData);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  public getUser(@Req() req: any) {
    const userId = req.user.id;
    return this.usersService.getUser(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete()
  public deleteUser(@Req() req: any) {
    const userId = req.user.id;
    return this.usersService.deleteUser(userId);
  }
}
