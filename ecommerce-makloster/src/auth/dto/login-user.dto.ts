import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsStrongPassword,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator'

export class LoginUserDto {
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
}
