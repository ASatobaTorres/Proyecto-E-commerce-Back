import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/dto-products.dto';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: boolean;
  imgUrl: string;
}

@Injectable()
export class ProductsRepository {
  products: Product[] = [
    {
      id: 1,
      name: 'Laptop Pro',
      description: 'High performance laptop for professionals.',
      price: 1500,
      stock: true,
      imgUrl: 'https://example.com/laptop-pro.jpg',
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse.',
      price: 40,
      stock: true,
      imgUrl: 'https://example.com/wireless-mouse.jpg',
    },
    {
      id: 3,
      name: 'Mechanical Keyboard',
      description: 'RGB mechanical keyboard.',
      price: 90,
      stock: true,
      imgUrl: 'https://example.com/mechanical-keyboard.jpg',
    },
    {
      id: 4,
      name: 'HD Monitor',
      description: '27-inch full HD monitor.',
      price: 220,
      stock: false,
      imgUrl: 'https://example.com/hd-monitor.jpg',
    },
    {
      id: 5,
      name: 'USB-C Hub',
      description: 'Multiport USB-C hub.',
      price: 35,
      stock: true,
      imgUrl: 'https://example.com/usb-c-hub.jpg',
    },
    {
      id: 6,
      name: 'Bluetooth Speaker',
      description: 'Portable Bluetooth speaker.',
      price: 60,
      stock: true,
      imgUrl: 'https://example.com/bluetooth-speaker.jpg',
    },
    {
      id: 7,
      name: 'Smartphone',
      description: 'Latest model smartphone.',
      price: 900,
      stock: false,
      imgUrl: 'https://example.com/smartphone.jpg',
    },
    {
      id: 8,
      name: 'Tablet',
      description: '10-inch Android tablet.',
      price: 300,
      stock: true,
      imgUrl: 'https://example.com/tablet.jpg',
    },
    {
      id: 9,
      name: 'External SSD',
      description: '1TB portable SSD.',
      price: 120,
      stock: true,
      imgUrl: 'https://example.com/external-ssd.jpg',
    },
    {
      id: 10,
      name: 'Gaming Chair',
      description: 'Comfortable ergonomic gaming chair.',
      price: 250,
      stock: true,
      imgUrl: 'https://example.com/gaming-chair.jpg',
    },
  ];
  findAll() {
    return this.products;
  }
  findById(id: number) {
    return this.products.find((prod) => prod.id === id);
  }
  save(product: CreateProductDto) {
    const newProduct = {
      id: this.products[this.products.length - 1].id + 1,
      ...product,
    };
    this.products.push(newProduct);
    return newProduct;
  }

  delete(id: number) {
    const deleteProduct = this.products.findIndex((prod) => prod.id === id);
    if (deleteProduct !== -1) {
      this.products.splice(deleteProduct, 1);
      return 'Producto eliminado con exito';
    }
    return '¡Producto no encontrado!';
  }
  update(id: number, products: Partial<Product>) {
    const index = this.products.findIndex((product) => product.id === id);

    if (index === -1) {
      return 'No hay Productos';
    }
    this.products[index] = products as Product;
    return products;
  }

  // getProducts() {
  //   return this.products;
  // }
}
