import { Injectable } from '@nestjs/common'
import { UsersRepository } from './users.repository'
import { User } from './users.entity'

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  findAll() {
    return this.usersRepository.findAll()
  }

  addOne(createUser: User) {
    return 'Esta acción crea un nuevo usuario'
  }

  findOne(id: string) {
    return `Esta acción devuelve el usuario con el id #${id}`
  }

  update(id: string, updateUser: User) {
    return `Esta acción actualiza el usuario con el id #${id}`
  }

  remove(id: string) {
    return `Esta acción elimina el usuario con el id #${id}`
  }
}
