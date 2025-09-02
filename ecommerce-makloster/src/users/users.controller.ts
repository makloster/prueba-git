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
import { UsersService } from './users.service'
import { User } from './entities/users.entity'
import { validateUser } from '../utils/validate'
import { AuthGuard } from '../auth/guards/auth.guard'
import { CreateUserDto } from './dto/create-user.dto'

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  // @UseGuards(AuthGuard)
  async getUsersList(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 5,
  ) {
    return await this.usersService.findAll(page, limit)
  }

  @Post()
  async addOne(@Body() createUser: CreateUserDto) {
    return await this.usersService.addOne(createUser)
  }

  @Get(':id')
  // @UseGuards(AuthGuard)
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.usersService.findOne(id)
  }

  @Put(':id')
  // @UseGuards(AuthGuard)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUser: CreateUserDto,
  ) {
    return await this.usersService.update(id, updateUser)
  }

  @Delete(':id')
  // @UseGuards(AuthGuard)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return await this.usersService.remove(id)
  }
}
