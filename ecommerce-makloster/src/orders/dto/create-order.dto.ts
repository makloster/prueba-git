export class CreateOrderProductDto {
  id: string
}

export class CreateOrderDto {
  userId: string
  products: CreateOrderProductDto[]
}
