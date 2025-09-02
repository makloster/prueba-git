import { Injectable } from '@nestjs/common'
import { UsersRepository } from './users.repository'
import { User } from './entities/users.entity'

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findAll(page: number, limit: number) {
    return await this.usersRepository.findAll(page, limit)
  }

  async addOne(user: Partial<User>) {
    return await this.usersRepository.addOne(user)
  }

  async findOne(id: string) {
    return await this.usersRepository.findOne(id)
  }

  async update(id: string, user: Partial<User>) {
    return await this.usersRepository.update(id, user)
  }

  async remove(id: string) {
    return await this.usersRepository.delete(id)
  }
}
