import { ArrayMinSize, IsArray, IsNotEmpty, IsUUID } from 'class-validator'
import { Product } from '../../products/entities/products.entity'

export class CreateOrderDto {
  @IsUUID()
  @IsNotEmpty()
  userId: string

  @IsArray()
  @ArrayMinSize(1, { message: 'Debe incluir al menos un producto' })
  products: Partial<Product>[]
}
