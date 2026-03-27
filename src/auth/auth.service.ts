import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from 'src/users/dtos/create.user.dto';
import { User } from 'src/users/users.schema';
import { UsersService } from 'src/users/users.service';
import { HashingProvider } from './providers/hashing.provider';
import { LoginDto } from 'src/users/dtos/login.dto';
import jwtConfig from 'src/config/jwt.config';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly userService: UsersService,

    @InjectModel(User.name)
    private readonly userModel: Model<User>,

    @Inject(HashingProvider)
    private readonly hashingPassword: HashingProvider,

    @Inject(jwtConfig.KEY)
    private readonly jwtConfigurtion: ConfigType<typeof jwtConfig>,

    private readonly jwtService: JwtService,
  ) {}

  public async signUp(userData: CreateUserDto) {
    const user = await this.userService.findUserByEmail(userData.email);

    if (user) {
      throw new BadRequestException('This email address already exist.');
    }

    const newUser = await this.userModel.create({
      ...userData,
      password: await this.hashingPassword.hashPassword(userData.password),
    });

    const token = await this.jwtService.signAsync(
      {
        id: newUser._id,
        email: newUser.email,
      },
      {
        secret: this.jwtConfigurtion.secret,
        audience: this.jwtConfigurtion.audience,
        issuer: this.jwtConfigurtion.issuer,
        expiresIn: this.jwtConfigurtion.expiresIn,
      },
    );

    return {
      status: 'success',
      token: token,
      message: 'User created successfully.',
    };
  }

  public async login(loginData: LoginDto) {
    const user = await this.userService.findUserByEmail(loginData.email);

    if (!user) {
      throw new BadRequestException('This email is not exist.');
    }

    const isEqual = await this.hashingPassword.comparePassword(
      loginData.password,
      user.password,
    );

    if (!isEqual) {
      throw new BadRequestException('Incorrect password.');
    }

    const token = await this.jwtService.signAsync(
      {
        id: user._id,
        email: user.email,
      },
      {
        secret: this.jwtConfigurtion.secret,
        audience: this.jwtConfigurtion.audience,
        issuer: this.jwtConfigurtion.issuer,
        expiresIn: this.jwtConfigurtion.expiresIn,
      },
    );

    return {
      status: 'success',
      token: token,
      message: 'User created successfully.',
    };
  }
}
