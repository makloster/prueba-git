import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  findAll() {
    console.log('llamando a /products');
    return 'Se llamó al endpoint de productos';
  }
}
