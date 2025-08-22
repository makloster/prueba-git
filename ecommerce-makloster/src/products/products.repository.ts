import { Product } from './products.entity'

export class ProductsRepository {
  private products: Product[] = []

  findAll(): Product[] {
    return this.products
  }
}
