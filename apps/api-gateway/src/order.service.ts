import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class OrderService {
  constructor(
    @Inject('ORDER_SERVICE')
    private client: ClientProxy,
  ) {}

  create(data: any) {
    return this.client.send('order.create', data);
  }

  getAll() {
    return this.client.send('order.getAll', {});
  }
}