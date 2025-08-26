import { Injectable } from '@nestjs/common'
import { UsersRepository } from './users.repository'
import { User } from './users.entity'

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  findAll(page: number, limit: number): Omit<User, 'password'>[] {
    const allUsers = this.usersRepository.findAll(page, limit)
    return allUsers.map(({ password, ...rest }) => rest)
  }

  addOne(createUser: User): string {
    this.usersRepository.addOne(createUser)
    return `Nuevo usuario creado con #${createUser.id}`
  }

  findOne(id: string): Omit<User, 'password'> | undefined {
    const userFound = this.usersRepository.findOne(id)
    if (userFound) {
      const { password, ...rest } = userFound
      return rest
    }
    return undefined
  }

  update(id: string, updateUser: User): string {
    return this.usersRepository.update(id, updateUser)
  }

  remove(id: string): string {
    return this.usersRepository.delete(id)
  }
}
