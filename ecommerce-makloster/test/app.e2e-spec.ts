import { Test, TestingModule } from '@nestjs/testing'
import { INestApplication } from '@nestjs/common'
import * as request from 'supertest'
import { App } from 'supertest/types'
import { AppModule } from './../src/app.module'
import { UsersRepository } from '../src/users/users.repository'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'

describe('AppController (e2e)', () => {
  let app: INestApplication<App>
  let mockUsersRepository: Partial<UsersRepository>
  let jwtService: JwtService

  const testUser = {
    id: '9f77ca79-5472-46ea-8fb7-bad32228d1eb',
    name: 'Juan',
    password: 'Pass!1234',
    email: 'juan@mail.com',
    isAdmin: false,
    phone: 555123456,
    country: 'Chile',
    address: 'Algunlugar 234',
    city: 'Santiago',
    orders: [],
  }

  beforeEach(async () => {
    mockUsersRepository = {
      findByEmail: jest.fn().mockResolvedValue(testUser),
    }

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(UsersRepository)
      .useValue(mockUsersRepository)
      .compile()

    app = moduleFixture.createNestApplication()
    await app.init()

    jwtService = moduleFixture.get<JwtService>(JwtService)
    jest.spyOn(bcrypt, 'compare').mockImplementation((password, hash) => {
      return Promise.resolve(password === 'Pass!1234')
    })
  })

  it('/auth/signin (POST) debería autenticar el usuario y retornar un token', () => {
    return request(app.getHttpServer())
      .post('/auth/signin')
      .send({ email: 'juan@mail.com', password: 'Pass!1234' })
      .expect((res) => {
        expect(res.body).toHaveProperty('token')
        expect(res.body.token).toBeDefined()
      })
  })

  afterAll(async () => {
    await app.close()
  })
})
