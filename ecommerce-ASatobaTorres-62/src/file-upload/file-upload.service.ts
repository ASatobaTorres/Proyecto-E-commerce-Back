import { Injectable, NotFoundException } from '@nestjs/common';
import { FileUploadRepository } from './file-upload.repository';
import { Products } from 'src/products/entities/products.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class FileUploadService {
  constructor(
    private readonly fileUploadRepository: FileUploadRepository,
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
  ) {}

  async uploadImage(file: Express.Multer.File, productsId: string) {
    const product = await this.productsRepository.findOneBy({ id: productsId });
    if (!product) {
      throw new NotFoundException(`Product with ID ${productsId} not found`);
    }

    const uploadResponse = await this.fileUploadRepository.uploadImage(file);

    await this.productsRepository.update(product.id, {
      imgUrl: uploadResponse.secure_url,
    });

    return await this.productsRepository.findOneBy({ id: productsId });
  }
}
