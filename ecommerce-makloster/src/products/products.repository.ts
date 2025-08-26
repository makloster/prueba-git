import { Product } from './products.entity'

export class ProductsRepository {
  private products: Product[] = [
    {
      id: '1',
      name: 'Teclado',
      description: 'Periférico',
      price: 300,
      stock: true,
      imgUrl: 'www.somepage.com/teclado.jpg',
    },
    {
      id: '2',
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

  findOne(id: string): Product | undefined {
    const productFound = this.products.find((product) => product.id == id)
    return productFound
  }

  addOne(newProduct: Product): string {
    const newId = this.findAll().length + 1
    newProduct.id = newId.toString()
    this.products.push(newProduct)
    return `Producto #${newProduct.id} creado`
  }

  update(id: string, updateProduct: Product): string {
    const index = this.products.findIndex((product) => product.id == id)

    this.products[index].name = updateProduct.name
    this.products[index].description = updateProduct.description
    this.products[index].price = updateProduct.price
    this.products[index].stock = updateProduct.stock
    this.products[index].imgUrl = updateProduct.imgUrl

    return `Producto #${index} actualizado`
  }

  delete(id: string): string {
    const index = this.products.findIndex((product) => product.id == id)
    this.products.splice(index, 1)

    return `Producto #${index} eliminado`
  }
}
