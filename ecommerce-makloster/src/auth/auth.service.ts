import { Injectable } from '@nestjs/common'
import { UsersRepository } from '../users/users.repository'
import { CreateUserDto } from '../users/dto/create-user.dto'
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async signUp(newUser: CreateUserDto) {
    const foundUser = await this.usersRepository.findByEmail(newUser.email)

    if (foundUser) {
      return 'El usuario ya existe!'
    }

    if (newUser.password !== newUser.confirmPassword) {
      throw new Error('Las contraseñas no coinciden!')
    }

    const hashedPassword = await bcrypt.hash(newUser.password, 10)

    if (!hashedPassword) {
      return 'Hubo un error al hashear el password!'
    }

    await this.usersRepository.addOne({
      ...newUser,
      password: hashedPassword,
    })

    const { password, confirmPassword, ...userWithoutPass } = newUser

    return userWithoutPass
  }

  async signIn(email: string, password: string) {
    const user = await this.usersRepository.findByEmail(email)
    if (!user || user?.password !== password) {
      return 'Credenciales incorrectas!'
    }
    return 'Login exitoso!'
  }
}
