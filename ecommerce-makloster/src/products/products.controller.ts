import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common'
import { ProductsService } from './products.service'
import { Product } from './entities/products.entity'
import { AuthGuard } from '../auth/guards/auth.guard'
import { RolesGuard } from '../auth/guards/roles.guard'
import { Role } from '../enum/roles.enum'
import { Roles } from '../decorators/roles/roles.decorator'
import { ApiTags } from '@nestjs/swagger'

@ApiTags('Productos - Endpoints')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  async findAll(@Query('page') page: number, @Query('limit') limit: number) {
    return await this.productsService.findAll(page, limit)
  }

  @Get('seeder')
  async addProducts() {
    return await this.productsService.addProducts()
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.productsService.findOne(id)
  }

  @Post()
  @UseGuards(AuthGuard)
  async addOne(@Body() createProduct: Product) {
    return await this.productsService.addOne(createProduct)
  }

  @Put(':id')
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  async update(
    @Query('id', ParseUUIDPipe) id: string,
    @Body() updateProduct: Product,
  ) {
    return await this.productsService.update(id, updateProduct)
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return await this.productsService.remove(id)
  }
}
