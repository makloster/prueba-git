import { InjectRepository } from '@nestjs/typeorm'
import { User } from './entities/users.entity'
import { Repository } from 'typeorm'

export class UsersRepository {
  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>,
  ) {}

  async findAll(page: number = 1, limit: number = 5): Promise<Partial<User>[]> {
    let users = await this.usersRepository.find()

    const startIndex = (page - 1) * limit
    const endIndex = startIndex + +limit

    users = users.slice(startIndex, endIndex)

    return users.map(({ password, ...user }) => user)
  }

  async findOne(id: string) {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: {
        orders: true,
      },
    })

    if (!user) {
      return 'Usuario no encontrado'
    }

    const { password, isAdmin, ...userWithoutPassword } = user

    return userWithoutPassword
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.usersRepository.findOneBy({ email })
  }

  async addOne(user: Partial<User>): Promise<Partial<User>> {
    const newUser = await this.usersRepository.save(user)

    const { password, isAdmin, ...userWithoutPassword } = newUser

    return userWithoutPassword
  }

  async update(id: string, user: Partial<User>) {
    await this.usersRepository.update(id, user)

    const updatedUser = await this.usersRepository.findOneBy({ id })

    const { password, isAdmin, ...userWithoutPassword } = updatedUser

    return userWithoutPassword
  }

  async delete(id: string): Promise<Partial<User> | string> {
    const user = await this.usersRepository.findOneBy({ id })

    if (!user) {
      return 'User not found'
    }

    this.usersRepository.remove(user)

    const { password, isAdmin, ...userWithoutPassword } = user

    return userWithoutPassword
  }
}
