import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { OrderDetail } from './entities/orders-details.entity'
import { Order } from './entities/orders.entity'
import { User } from '../users/entities/users.entity'
import { Product } from '../products/entities/products.entity'
import { OrdersService } from './orders.service'
import { OrdersRepository } from './orders.repository'
import { OrdersController } from './orders.controller'

@Module({
  imports: [TypeOrmModule.forFeature([OrderDetail, Order, User, Product])],
  providers: [OrdersService, OrdersRepository],
  controllers: [OrdersController],
})
export class OrdersModule {}
