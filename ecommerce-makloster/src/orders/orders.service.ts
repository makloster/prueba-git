import { Injectable } from '@nestjs/common'
import { OrdersRepository } from './orders.repository'
import { CreateOrderDto } from './dto/create-order.dto'

@Injectable()
export class OrdersService {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async addOrder(dto: CreateOrderDto) {
    const { userId, products } = dto

    return await this.ordersRepository.addOrder(userId, products)
  }

  async getOrder(id: string) {
    return await this.ordersRepository.getOrder(id)
  }
}
