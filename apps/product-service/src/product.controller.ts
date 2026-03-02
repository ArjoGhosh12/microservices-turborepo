import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class ProductController {

  @MessagePattern('product.create')
  create(data: any) {
    return {
      message: 'Product created successfully',
      data,
    };
  }

  @MessagePattern('product.getAll')
  getAll() {
    return [
      { id: 1, name: 'Laptop' },
      { id: 2, name: 'Phone' },
    ];
  }
}