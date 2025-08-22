import { User } from './users.entity'

export class UsersRepository {
  private users: User[] = [
    {
      id: 1,
      email: 'pepe@mail.com',
      name: 'Jose Perez',
      password: 'Pass!1234',
      address: 'Algún lugar 234',
      phone: '78465123',
      country: 'Argentina',
      city: 'Santa Fe',
    },
    {
      id: 2,
      email: 'carlitos@mail.com',
      name: 'Carlos Lopez',
      password: 'Pass!1234',
      address: 'Algún lugar 756',
      phone: '78465123',
    },
  ]

  findAll(): User[] {
    return this.users
  }
}
