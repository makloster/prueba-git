import { ApiProperty } from '@nestjs/swagger'
import {
  IsEmail,
  IsEmpty,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsStrongPassword,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator'

export class CreateUserDto {
  @ApiProperty({
    required: true,
    description: 'Nombre de usuario',
    example: 'JuanPerez',
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(80)
  name: string

  @ApiProperty({
    required: true,
    description: 'Mail del usuario',
    example: 'juanperez@mail.com',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string

  @IsNotEmpty()
  @IsString()
  @MinLength(8)
  @MaxLength(15)
  @IsStrongPassword({
    minUppercase: 1,
    minLowercase: 1,
    minNumbers: 1,
  })
  @Matches(/^[A-Za-z\d!@#$%^&*]+$/, {
    message:
      'Solo se permiten los siguientes símbolos: !@#$%^&* (sin otros caracteres especiales)',
  })
  @Matches(/[!@#$%^&*]/, {
    message: 'Debe incluir al menos uno de los siguientes símbolos: !@#$%^&*',
  })
  password: string

  @IsNotEmpty()
  confirmPassword: string

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(80)
  address: string

  @IsNotEmpty()
  @IsNumber()
  phone: number

  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  @MaxLength(20)
  country: string

  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  @MaxLength(20)
  city: string

  @IsEmpty()
  isAdmin?: boolean
}
