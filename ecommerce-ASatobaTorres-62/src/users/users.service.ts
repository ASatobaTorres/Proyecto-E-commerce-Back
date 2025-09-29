import { Injectable, NotFoundException } from '@nestjs/common';
import { Users } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class usersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}

  async findAll(page: number = 1, limit: number = 5) {
    const take = limit > 0 ? limit : 5;
    const skip = (page - 1) * take;

    const [users, total] = await this.usersRepository.findAndCount({
      take: take,
      skip: skip,
    });
    return {
      users,
      total,
      page,
      lastPage: Math.ceil(total / take),
    };
  }

  async findById(id: string) {
    const notFoundId = await this.usersRepository.findOne({
      where: { id },
      relations: { order: true },
    });
    if (!notFoundId) {
      throw new NotFoundException('Usuario con id no encontrado');
    }
    return notFoundId;
  }

  async delete(id: string) {
    const result = await this.usersRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Usuario no encontrado');
    }
    return { message: 'Usuario eliminado correctamente' };
  }

  async update(id: string, userData: Partial<Users>) {
    const user = await this.usersRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const updated = Object.assign(user, userData);
    return await this.usersRepository.save(updated);
  }
}
