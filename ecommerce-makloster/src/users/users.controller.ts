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
  Query,
  UseGuards,
} from '@nestjs/common'
import { UsersService } from './users.service'
import { User } from './entities/users.entity'
import { validateUser } from '../utils/validate'
import { AuthGuard } from '../auth/guards/auth.guard'

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard)
  async getUsersList(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 5,
  ) {
    return await this.usersService.findAll(page, limit)
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async addOne(@Body() createUser: User) {
    if (validateUser(createUser)) {
      return await this.usersService.addOne(createUser)
    } else {
      return 'Usuario no válido'
    }
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard)
  async findOne(@Param('id') id: string) {
    return await this.usersService.findOne(id)
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard)
  async update(@Param('id') id: string, @Body() updateUser: User) {
    if (validateUser(updateUser)) {
      return await this.usersService.update(id, updateUser)
    } else {
      return 'Usuario no válido'
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  // @UseGuards(AuthGuard)
  async remove(@Param('id') id: string) {
    return await this.usersService.remove(id)
  }
}
