import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Products } from './entities/products.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Categories } from 'src/categories/entities/category.entity';
import * as data from '../activity_Products.json';
// import { Product } from './products.repository';
// import { CreateProductDto } from './dto/dto-products.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
    @InjectRepository(Categories)
    private readonly categoriesRepository: Repository<Categories>,
  ) {}

  async seeder() {
    const categories = await this.categoriesRepository.find();
    const newProducts: Products[] = data.map((ele) => {
      const category: Categories | undefined = categories.find(
        (category) => ele.category === category.name,
      );

      const newProduct = new Products();
      newProduct.name = ele.name;
      newProduct.description = ele.description;
      newProduct.price = ele.price;
      newProduct.stock = ele.stock;
      newProduct.category = category!;

      return newProduct;
    });

    await this.productsRepository.upsert(newProducts, ['name']);
    return 'New products created';
  }
  async getProducts(page: number = 1, limit: number = 5) {
    let products: Products[] = await this.productsRepository.find();

    const start = (page - 1) * limit;
    const end = start + limit;
    products = products.slice(start, end);

    return products;
  }

  // findById(id: number) {
  //   return this.productsRepository.findById(id);
  // }

  // save(product: CreateProductDto) {
  //   return this.productsRepository.save(product);
  // }

  // delete(id: number) {
  //   return this.productsRepository.delete(id);
  // }

  // update(id: number, product: Partial<Product>) {
  //   return this.productsRepository.update(id, product);
  // }
}
