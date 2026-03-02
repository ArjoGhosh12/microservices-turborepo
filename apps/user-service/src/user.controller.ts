import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class UserController {

  @MessagePattern('user.create')
  create(data: any) {
    return {
      message: 'User created successfully',
      data,
    };
  }

  @MessagePattern('user.getAll')
  getAll() {
    return [
      { id: 1, name: 'John' },
      { id: 2, name: 'Alice' },
    ];
  }
}