import { Body, Controller, Post } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@ApiTags('Categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @ApiBearerAuth('access-token')
  @Post('seeder')
  @ApiOperation({ summary: 'Sembrar categorías desde Activity_Products' })
  @ApiResponse({
    status: 200,
    description: 'Las categorias fueron sembradas exitosamente',
    schema: {
      example: {
        success: true,
        message: 'Categorias sembradas correctamente',
        data: [
          { id: 1, name: 'categoria 1' },
          { id: 2, name: 'categoria 2' },
        ],
      },
    },
  })
  async seeder() {
    return this.categoriesService.seeder();
  }

  @ApiBearerAuth('access-token')
  @Post()
  @ApiOperation({ summary: 'Crear una nueva categoría' })
  @ApiResponse({
    status: 201,
    description: 'La categoria fue creada exitosamente',
    schema: {
      example: {
        success: true,
        message: 'Categoria creada correctamente',
        data: { id: 1, name: 'categoria 1' },
      },
    },
  })
  @ApiBody({ type: CreateCategoryDto })
  async create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.create(createCategoryDto);
  }
}
