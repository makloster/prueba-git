import { Injectable } from '@nestjs/common'
import { UsersRepository } from '../users/users.repository'

@Injectable()
export class AuthService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async signIn(email: string, password: string) {
    const user = await this.usersRepository.findByEmail(email)
    if (!user || user?.password !== password) {
      return 'Credenciales incorrectas!'
    }
    return 'Login exitoso!'
  }
}
