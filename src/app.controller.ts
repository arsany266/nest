import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(@Res() res: Response) {
    const message = this.appService.getHello();
    res.status(200).json({ message: 'done', data: message });
  }

  @Get('/users')
  getAllUsers() {
    return 'get all users api from app.conrtoller.ts';
  }

  @Post()
  addUsers(@Req() req: Request) {
    console.log(req.body);
    return 'add user';
  }

  @Post('/distruct')
  addUserssss(@Body() { email, password }: any) {
    console.log(email, password);
    return 'add user';
  }
}
