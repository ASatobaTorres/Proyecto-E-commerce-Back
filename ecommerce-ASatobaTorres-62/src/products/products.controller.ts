import { Controller, Get, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('/seeder')
  seeder() {
    return this.productsService.seeder();
  }

  @Get()
  findAll(@Query('page') page: string, @Query('limit') limit: string) {
    if (limit && page) {
      return this.productsService.getProducts(+page, +limit);
    }
    return this.productsService.getProducts(1, 5);
  }
}
