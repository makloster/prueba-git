import { User } from './users.entity'

export class UsersRepository {
  private users: User[] = []

  findAll(): User[] {
    return this.users
  }
}
