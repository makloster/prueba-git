import { Product } from './products.entity'

export class ProductsRepository {
  private products: Product[] = [
    {
      id: 1,
      name: 'Teclado',
      description: 'Periférico',
      price: 300,
      stock: true,
      imgUrl: 'www.somepage.com/teclado.jpg',
    },
    {
      id: 2,
      name: 'Monitor',
      description: 'Periférico visual',
      price: 1000,
      stock: false,
      imgUrl: 'www.somepage.com/monitor.jpg',
    },
  ]

  findAll(): Product[] {
    return this.products
  }
}
