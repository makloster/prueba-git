import { Test, TestingModule } from '@nestjs/testing'
import { User } from './entities/users.entity'
import { UsersController } from './users.controller'
import { UsersService } from './users.service'
import { AuthGuard } from '../auth/guards/auth.guard'
import { JwtService } from '@nestjs/jwt'

describe('UsersController', () => {
  let controller: UsersController
  let mockUsersService

  const mockUsers: User[] = [
    {
      id: '9f77ca79-5472-46ea-8fb7-bad32228d1eb',
      name: 'Juan',
      password: 'Pass!1234',
      email: 'juan@mail.com',
      isAdmin: false,
      phone: 555123456,
      country: 'Chile',
      address: 'Algunlugar 234',
      city: 'Santiago',
      orders: [],
    },
    {
      id: '884c96c0-47e3-4d86-b99c-08634d0ba3e8',
      name: 'Maria',
      password: 'Pass!1234',
      email: 'maria@mail.com',
      isAdmin: false,
      phone: 215123456,
      country: 'Uruguay',
      address: 'Otrolugar 344',
      city: 'Montevideo',
      orders: [],
    },
  ]

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: {
            findAll: jest.fn().mockResolvedValue(mockUsers),
            findOne: jest.fn().mockResolvedValue(mockUsers[0]),
          },
        },
        {
          provide: AuthGuard,
          useValue: {
            canActivate: jest.fn().mockReturnValue(true),
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn().mockReturnValue('mock-token'),
            verify: jest.fn().mockReturnValue({ userId: 'mock-user-id' }),
          },
        },
      ],
    }).compile()

    controller = module.get<UsersController>(UsersController)
    mockUsersService = module.get<UsersService>(UsersService)
  })

  it('el controlador debería estar definido', () => {
    expect(controller).toBeDefined()
  })

  it('findall debería retornar la lista de usuarios', async () => {
    const result = await controller.getUsersList()

    expect(result).toEqual(mockUsers)
    expect(mockUsersService.findAll).toHaveBeenCalled()
  })

  it('findOne debería retornar un usuario', async () => {
    const result = await controller.findOne(
      '9f77ca79-5472-46ea-8fb7-bad32228d1eb',
    )

    expect(result).toEqual(mockUsers[0])
    expect(mockUsersService.findOne).toHaveBeenCalledWith(
      '9f77ca79-5472-46ea-8fb7-bad32228d1eb',
    )
  })
})
