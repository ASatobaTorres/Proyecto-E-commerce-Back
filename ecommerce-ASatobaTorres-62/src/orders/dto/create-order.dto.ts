import { ApiProperty } from '@nestjs/swagger';
import { ArrayNotEmpty, IsArray, IsNotEmpty, IsUUID } from 'class-validator';
import { Products } from 'src/products/entities/products.entity';

export class createOrderDto {
  @ApiProperty({
    description:
      'ID del usuario que realiza el pedido. Debe coincidir con el identificador de un usuario previamente registrado.',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsNotEmpty({ message: 'El ID del usuario es obligatorio' })
  @IsUUID('4', { message: 'El ID del usuario debe ser un UUID válido' })
  usersId: string;

  @ApiProperty({
    description:
      'Lista de productos a incluir en el pedido. Cada producto debe contener al menos un ID.',

    example: [
      { id: 'a4e6caff-df2c-4b19-92ae-7d3cf7bb2f0f' },
      { id: 'b7d5e1f2-94bb-44e8-80b9-3b44df9178d9' },
    ],
  })
  @IsArray()
  @ArrayNotEmpty({ message: 'La lista de productos no puede estar vacía' })
  productsId: Partial<Products[]>;
}
