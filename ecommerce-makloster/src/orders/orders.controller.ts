import { Body, Controller, Get, Param, Post } from '@nestjs/common'
import { OrdersService } from './orders.service'
import { CreateOrderDto } from './dto/create-order.dto'

@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  async addOrder(@Body() createOrderDto: CreateOrderDto) {
    return await this.ordersService.addOrder(createOrderDto)
  }

  @Get(':id')
  async getOrder(@Param('id') id: string) {
    return await this.ordersService.getOrder(id)
  }
}
