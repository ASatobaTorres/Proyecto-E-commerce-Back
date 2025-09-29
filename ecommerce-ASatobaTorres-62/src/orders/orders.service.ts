import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { createOrderDto } from './dto/create-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Orders } from './entities/order.entity';
import { Repository } from 'typeorm';
import { Users } from 'src/users/entities/user.entity';
import { OrderDetails } from './entities/orderDetails.entity';
import { Products } from 'src/products/entities/products.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Users)
    private usersRepository: Repository<Users>,
    @InjectRepository(Orders)
    private ordersRepository: Repository<Orders>,
    @InjectRepository(OrderDetails)
    private orderDetailsRepository: Repository<OrderDetails>,
    @InjectRepository(Products)
    private productsRepository: Repository<Products>,
  ) {}

  async create(createOrderDto: createOrderDto) {
    const user: Users | null = await this.usersRepository.findOneBy({
      id: createOrderDto.usersId,
    });

    if (!user) {
      throw new Error('User not found');
    }
    const order = new Orders();
    order.user = user;
    order.date = new Date();

    const newOrder = await this.ordersRepository.save(order);

    let total = 0;

    const productsArray: Products[] = await Promise.all(
      createOrderDto.productsId.map(async (ele) => {
        const product: Products | null =
          await this.productsRepository.findOneBy({
            id: ele?.id,
          }); // insctance de Products[]

        if (!product) {
          throw new NotFoundException('Product not found');
        }
        if (product.stock <= 0) {
          throw new BadRequestException(
            `Product ${product.name} is out of stock`,
          );
        }
        total += Number(product.price);

        await this.productsRepository.update(
          { id: product.id },
          { stock: product.stock - 1 },
        );
        return product;
      }),
    );

    const orderDetail = new OrderDetails();
    orderDetail.order = newOrder; // Order[]
    orderDetail.price = Number(total.toFixed(2)); //formato decimal 99.99
    orderDetail.products = productsArray;

    await this.orderDetailsRepository.save(orderDetail);

    return await this.ordersRepository.find({
      where: { id: newOrder.id }, // buscar por id despues de actualizar, solo los detalles de la orden
      relations: {
        orderDetails: true,
      },
    });
    // return 'this action adds a new order';
  }

  // findAll() {
  //   return `This action returns all orders`;
  // }

  async findOne(id: string) {
    const order: Orders | null = await this.ordersRepository.findOne({
      where: { id: id.toString() },
      relations: {
        orderDetails: {
          products: true,
        },
      },
    });
    if (!order) {
      throw new Error();
    }
    return order;
  }

  // update(id: number, updateOrderDto: UpdateOrderDto) {
  //   return `This action updates a #${id} order with data: ${JSON.stringify(updateOrderDto)}`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} order`;
  // }
}
