// import { CustomValidationPipe } from 'src/common/pipes/validation.pipe';
import { addUserDto } from './dto/user.dto';
import { UserService } from './user.service';
import {
  BadRequestException,
  Body,
  Controller,
  Get,
  ParseEnumPipe,
  ParseIntPipe,
  Post,
  ValidationPipe,
} from '@nestjs/common';
import { addUserSchema } from './user.validation';
import { ValidationPipeClassValidator } from 'src/common/pipes/validation.pipe.classvalidator';
import { userSchema } from 'src/db/models/user.model';
import { log } from 'node:console';

@Controller('users')
export class UserController {
  constructor(private readonly UserServicee: UserService) {}
  @Get('get-all-users')
  getAllUsers() {
    const data = this.UserServicee.getAllUsers();
    return data;
  }

  @Post('add-user')
  addUser(@Body(new ValidationPipe()) data: addUserDto) {
    const user = this.UserServicee.addUser(data);
    return user;
  }
}
