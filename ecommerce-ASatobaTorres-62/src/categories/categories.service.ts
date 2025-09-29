import { Injectable } from '@nestjs/common';
import * as data from '../activity_Products.json';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categories } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Categories)
    private readonly categoryRepository: Repository<Categories>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto) {
    try {
      const category = this.categoryRepository.create(createCategoryDto);
      const savedCategory = await this.categoryRepository.save(category);

      return {
        success: true,
        message: 'Categoria creada exitosamente',
        data: savedCategory,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error al crear la categoria',
        error: error.message,
      };
    }
  }
  async findAll() {
    try {
      const categories = await this.categoryRepository.find();
      return {
        succes: true,
        count: categories.length,
        data: categories,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error al obtener las categorias',
        error: error.message,
      };
    }
  }

  async seeder() {
    try {
      const categoriesName = new Set(data.map((name) => name.category));
      const categoriesArrayData = Array.from(categoriesName);
      const categories = categoriesArrayData.map((categoryName) => ({
        name: categoryName,
      }));
      await this.categoryRepository.upsert(categories, ['name']);

      const allCategories = await this.categoryRepository.find();
      return {
        success: true,
        message: 'Categorias sembradas exitosamente',
        data: allCategories,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Error al obtener categorias',
        error: error.message,
      };
    }
  }
}
