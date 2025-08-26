import { User } from './users.entity'

export class UsersRepository {
  private users: User[] = [
    {
      id: '1',
      email: 'pepe@mail.com',
      name: 'Jose Perez',
      password: 'Pass!1234',
      address: 'Algún lugar 234',
      phone: '78465123',
      country: 'Argentina',
      city: 'Santa Fe',
    },
    {
      id: '2',
      email: 'carlitos@mail.com',
      name: 'Carlos Lopez',
      password: 'Pass!1234',
      address: 'Algún lugar 756',
      phone: '78465123',
    },
  ]

  findAll(page: number = 1, limit: number = 5): User[] {
    const startIndex = (page - 1) * limit
    return this.users.slice(startIndex, startIndex + limit)
  }

  findOne(id: string): User | undefined {
    const userFound = this.users.find((user) => user.id == id)
    return userFound
  }

  findByEmail(email: string): User | undefined {
    const userFound = this.users.find((user) => user.email == email)
    return userFound
  }

  addOne(newUser: User): string {
    const newId = this.findAll().length + 1
    newUser.id = newId.toString()
    this.users.push(newUser)
    return `Usuario #${newUser.id} creado`
  }

  update(id: string, updateUser: User): string {
    const index = this.users.findIndex((user) => user.id == id)

    this.users[index].email = updateUser.email
    this.users[index].name = updateUser.name
    this.users[index].password = updateUser.password
    this.users[index].address = updateUser.address
    this.users[index].phone = updateUser.phone
    this.users[index].country = updateUser.country
    this.users[index].city = updateUser.city

    return `Usuario #${index} actualizado`
  }

  delete(id: string): string {
    const index = this.users.findIndex((user) => user.id == id)
    this.users.splice(index, 1)

    return `Usuario #${index} eliminado`
  }
}
