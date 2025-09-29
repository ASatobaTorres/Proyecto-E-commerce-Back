import { ApiProperty, PickType } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  IsNumberString,
  Length,
  IsEmpty,
  Validate,
} from 'class-validator';
import { MatchPassword } from 'src/helpers/matchPassword';

export class CreateUserDto {
  @ApiProperty({
    description: 'Correo electrónico del usuario',
    example: 'correo1222223@example.com',
  })
  @IsNotEmpty()
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  email: string;

  @ApiProperty({
    description: 'Nombre completo del usuario',
    example: 'Andrés Satoba',
  })
  @IsNotEmpty()
  @IsString({ message: 'El nombre debe ser una cadena de texto' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  name: string;

  @ApiProperty({
    description:
      'La contraseña del usuario debe tener al menos un caracter especial, un numero y una letra en Mayuscula',
    example: '1235And*',
  })
  @IsNotEmpty()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  @MaxLength(15, {
    message: 'La contraseña no puede tener más de 15 caracteres',
  })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/, {
    //expresion regular
    message:
      'La contraseña debe contener al menos una letra, un número y un carácter especial',
  })
  password: string;

  @ApiProperty({
    description: 'Confirmacion de contraseña',
    example: '1235And*',
  })
  @Validate(MatchPassword, ['password'])
  confirmPassword: string;

  @ApiProperty({
    description: 'Dirección física del usuario.',
    example: 'Calle 123 #45-67, Bogotá',
  })
  @IsNotEmpty({ message: 'La dirección no puede estar vacía' })
  @IsString({ message: 'La dirección debe ser texto' })
  address: string;

  @ApiProperty({
    description: 'Número de teléfono del usuario (solo dígitos).',
    example: '3216549870',
  })
  @IsNotEmpty({ message: 'El número de teléfono es obligatorio' })
  @IsNumberString(
    {},
    { message: 'El número de teléfono solo debe contener dígitos' },
  )
  @Length(7, 15, {
    message: 'El número de teléfono debe tener entre 7 y 15 dígitos',
  })
  phone: string;

  @ApiProperty({
    description: 'Pais de residencia del usuario',
    example: 'Colombia',
  })
  @IsNotEmpty({ message: 'El país es obligatorio' })
  @IsString({ message: 'El país debe ser texto' })
  @MinLength(5)
  @MaxLength(20)
  country: string;

  @ApiProperty({
    description: 'Ciudad de residencia del usuario.',
    example: 'Tunja',
  })
  @IsNotEmpty({ message: 'La ciudad es obligatoria' })
  @IsString({ message: 'La ciudad debe ser texto' })
  @MinLength(5)
  @MaxLength(20)
  city: string;

  // @ApiProperty({
  //   description:
  //     'Indica si el usuario tiene rol de administrador. Este valor debe estar vacío en el registro.',
  //   example: false,
  // })
  @IsEmpty()
  isAdmin: boolean;
}

export class LoginDTO extends PickType(CreateUserDto, ['password', 'email']) {}
