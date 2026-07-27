import { InjectModel } from '@nestjs/mongoose';
import { addUserDto } from './dto/user.dto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { User } from 'src/db/models/user.model';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
  userModel: Model<User>;
  constructor(@InjectModel(User.name) userModel: Model<User>) {
    this.userModel = userModel;
  }

  getAllUsers() {
    return this.userModel.find();
  }

  async addUser(data: addUserDto) {
    const { name, email, password, phone, age, role, gender } = data;
    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    await this.userModel.create(data);
    return { message: 'add user data ', data };
  }
}