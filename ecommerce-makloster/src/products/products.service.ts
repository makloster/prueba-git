import { Injectable } from '@nestjs/common'
import { ProductsRepository } from './products.repository'
import { Product } from './products.entity'

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  findAll() {
    return this.productsRepository.findAll()
  }

  addOne(createProduct: Product): string {
    this.productsRepository.addOne(createProduct)
    return `Nuevo producto creado con #${createProduct.id}`
  }

  findOne(id: string): Product | undefined {
    return this.productsRepository.findOne(id)
  }

  update(id: string, updateProduct: Product): string {
    return this.productsRepository.update(id, updateProduct)
  }

  remove(id: string): string {
    return this.productsRepository.delete(id)
  }
}
