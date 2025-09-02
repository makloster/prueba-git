import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { Product } from '../../products/entities/products.entity'
import { Order } from './orders.entity'

@Entity()
export class OrderDetail {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  price: number

  @OneToOne(() => Order, (order) => order.orderDetail)
  order: Order

  @ManyToMany(() => Product)
  @JoinTable({
    name: 'order_details_products',
  })
  products: Product[]
}
