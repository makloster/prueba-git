import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common'
import { UsersService } from './users.service'
import { AuthGuard } from '../auth/guards/auth.guard'
import { CreateUserDto } from './dto/create-user.dto'
import { RolesGuard } from '../auth/guards/roles.guard'
import { Roles } from '../decorators/roles/roles.decorator'
import { Role } from '../enum/roles.enum'
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger'

@ApiTags('Usuarios - Endpoints')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Lista todos los usuarios' })
  @ApiResponse({
    status: 200,
    description: 'Listado obtenido satisfactoriamente',
  })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  async getUsersList(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 5,
  ) {
    return await this.usersService.findAll(page, limit)
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.usersService.findOne(id)
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUser: CreateUserDto,
  ) {
    return await this.usersService.update(id, updateUser)
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return await this.usersService.remove(id)
  }
}
