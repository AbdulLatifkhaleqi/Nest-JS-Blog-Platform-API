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
import { TokenProvider } from './providers/token.provider';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly userService: UsersService,

    @InjectModel(User.name)
    private readonly userModel: Model<User>,

    @Inject(HashingProvider)
    private readonly hashingPassword: HashingProvider,

    private readonly tokenProvider: TokenProvider,
  ) {}

  ////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////
  ////////////////////// Sign up user.
  public async signUp(userData: CreateUserDto) {
    const existUser = await this.userService.findUserByEmail(userData.email);

    if (existUser) {
      throw new BadRequestException('This email address already exist.');
    }

    const hashedPassword = await this.hashingPassword.hashPassword(
      userData.password,
    );

    const newUser = new this.userModel({
      ...userData,
      password: hashedPassword,
    });

    await newUser.save();

    const token = await this.tokenProvider.generateToken(
      newUser._id.toString(),
      newUser.email,
    );

    return {
      status: 'success',
      token: token,
      message: 'User created successfully.',
    };
  }

  /////////////////////////////////////////////////////////////
  //////////////////////////////////////////////////
  ///////////////////// login user.
  public async login(loginData: LoginDto) {
    const existUser = await this.userService.findUserByEmail(loginData.email);

    if (!existUser) {
      throw new BadRequestException('Invalid email or  password.');
    }

    const isEqual = await this.hashingPassword.comparePassword(
      loginData.password,
      existUser.password,
    );

    if (!isEqual) {
      throw new BadRequestException('Invalid email or password.');
    }

    const token = await this.tokenProvider.generateToken(
      existUser._id.toString(),
      existUser.email,
    );

    return {
      status: 'success',
      token: token,
      message: 'Login successfully.',
    };
  }
}
