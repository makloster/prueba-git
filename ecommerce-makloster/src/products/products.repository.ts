import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Category } from '../categories/entities/categories.entity'
import { Product } from './entities/products.entity'
import * as data from '../utils/seeder.json'

export class ProductsRepository {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
  ) {}

  async findAll(page: number = 1, limit: number = 5): Promise<Product[]> {
    const products = await this.productsRepository.find({
      relations: {
        category: true,
      },
    })

    let inStock = products.filter((product) => product.stock > 0)

    const startIndex = (page - 1) * limit
    const endIndex = startIndex + +limit

    inStock = inStock.slice(startIndex, endIndex)

    return inStock
  }

  async findOne(id: string) {
    const product = await this.productsRepository.findOneBy({ id })

    if (!product) {
      return 'Product not found'
    }

    return product
  }

  async addProducts() {
    const categories = await this.categoriesRepository.find() // smartphone, monitor, keyboard, mouse

    data?.map(async (element) => {
      const relatedCategory = categories.find(
        (category) => category.name === element.category,
      )

      const product = new Product()
      product.name = element.name
      product.description = element.description
      product.price = element.price
      product.stock = element.stock
      product.category = relatedCategory

      await this.productsRepository
        .createQueryBuilder()
        .insert()
        .into(Product)
        .values(product)
        .orUpdate(['description', 'price', 'stock'], ['name'])
        .execute()
    })

    return 'Productos agregados'
  }

  async update(id: string, product: Product) {
    await this.productsRepository.update(id, product)

    const updatedProduct = await this.productsRepository.findOneBy({ id })

    return updatedProduct
  }

  async addOne(product: Partial<Product>): Promise<Partial<Product>> {
    const newProduct = await this.productsRepository.save(product)

    return newProduct
  }

  async remove(id: string): Promise<Partial<Product> | string> {
    const product = await this.productsRepository.findOneBy({ id })

    if (!product) {
      return 'Producto no encontrado'
    }

    this.productsRepository.remove(product)

    return product
  }
}
