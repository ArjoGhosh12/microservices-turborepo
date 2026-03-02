import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class OrderController {

  @MessagePattern('order.create')
  create(data: any) {
    return { message: 'Order created', data };
  }

  @MessagePattern('order.getAll')
  getAll() {
    return [{ id: 1, item: 'Book' }];
  }
}