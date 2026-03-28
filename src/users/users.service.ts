import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './users.schema';
import { Model } from 'mongoose';
import { AuthService } from 'src/auth/auth.service';
import { CreateUserDto } from './dtos/create.user.dto';
import { LoginDto } from './dtos/login.dto';
import { UpdateUserDto } from './dtos/update.user.dto';
import { HashingProvider } from 'src/auth/providers/hashing.provider';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,

    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,

    private readonly hashinPassword: HashingProvider,
  ) {}

  //////////////////////////////////////////////////
  ///////////////////// find user by email.
  public async findUserByEmail(email: string) {
    const user = await this.userModel.findOne({ email });
    return user;
  }

  //////////////////////////////////////////////////
  //////////////////// create user.
  public async createUser(userData: CreateUserDto) {
    return await this.authService.signUp(userData);
  }

  //////////////////////////////////////////////////
  //////////////////// login user.
  public async loginUser(loginData: LoginDto) {
    return await this.authService.login(loginData);
  }

  //////////////////////////////////////////////////
  //////////////////// update user.
  public async updateuser(userId: string, userData: UpdateUserDto) {
    if (userData.password) {
      userData.password = await this.hashinPassword.hashPassword(
        userData.password,
      );
    }

    const updatedUser = await this.userModel.findByIdAndUpdate(
      userId,
      { $set: userData },
      {
        new: true,
      },
    );

    if (!updatedUser) {
      throw new NotFoundException('User not found.');
    }

    return {
      status: 'success',
      message: 'User updated successfully.',
    };
  }

  //////////////////////////////////////////////////
  //////////////////// get user.
  public async getUser(id: string) {
    const user = await this.userModel.findById(id).select('-password');

    if (!user) {
      throw new NotFoundException('User not found.');
    }

    return {
      status: 'success',
      data: user,
      message: 'User find successfully.',
    };
  }

  /////////////////////////////////////////////////
  //////////////////// delete user.
  public async deleteUser(id: string) {
    const deleted = await this.userModel.findByIdAndDelete(id);

    if (!deleted) {
      throw new NotFoundException('User not found.');
    }

    return {
      status: 'success',
      message: 'User deleted successfully.',
    };
  }
}
