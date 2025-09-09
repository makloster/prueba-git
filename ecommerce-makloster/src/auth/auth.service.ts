import { Injectable } from '@nestjs/common'
import { UsersRepository } from '../users/users.repository'
import { CreateUserDto } from '../users/dto/create-user.dto'
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private jwtService: JwtService,
  ) {}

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
    const userFound = await this.usersRepository.findByEmail(email)
    if (!userFound) {
      return 'Credenciales no válidas!'
    }
    const isPasswordMatch = await bcrypt.compare(password, userFound?.password)
    if (!isPasswordMatch) {
      return 'Credenciales no válidas!'
    }

    const userPayload = {
      id: userFound.id,
      email: userFound.email,
      isAdmin: userFound.isAdmin,
    }

    const token = this.jwtService.sign(userPayload)

    return {
      token,
      message: 'Usuario logueado exitosamente!',
    }
  }
}
