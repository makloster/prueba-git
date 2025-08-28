import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common'
import { ProductsService } from './products.service'
import { Product } from './products.entity'
import { AuthGuard } from '../auth/guards/auth.guard'

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  getProductsList() {
    return this.productsService.findAll()
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  // @UseGuards(AuthGuard)
  addOne(@Body() createProduct: Product) {
    return this.productsService.addOne(createProduct)
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id)
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard)
  update(@Param('id') id: string, @Body() updateProduct: Product) {
    return this.productsService.update(id, updateProduct)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard)
  remove(@Param('id') id: string) {
    return this.productsService.remove(id)
  }
}
