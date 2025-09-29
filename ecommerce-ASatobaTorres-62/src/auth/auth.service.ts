import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto, LoginDTO } from 'src/users/dto/create-user.dto';
import { Users } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users) private usersRepository: Repository<Users>,
    private readonly jwtService: JwtService,
  ) {}
  async register(user: CreateUserDto): Promise<Users> {
    // //eslint-disable-next-line @typescript-eslint/no-unused-vars
    // const { confirmPassword, ...userWithoutPassword } = user;
    const findUser = await this.usersRepository.findOneBy({
      email: user.email,
    });

    if (findUser) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(user.password, 10);

    const newUser = this.usersRepository.create({
      ...user,
      password: hashedPassword,
      phone: Number(user.phone),
    });
    return await this.usersRepository.save(newUser);
  }

  async singIn(credentials: LoginDTO) {
    const findUser: Users | null = await this.usersRepository.findOneBy({
      email: credentials.email,
    });

    if (!findUser) throw new BadRequestException('Bad Creedentials');
    //desencriptacion de contraseña
    const matchingPassword = await bcrypt.compare(
      credentials.password,
      findUser.password,
    );
    if (!matchingPassword) throw new BadRequestException('Bad credentials');

    const payload = {
      id: findUser.id,
      email: findUser.email,
      isAdmin: findUser.isAdmin,
    };
    const token = this.jwtService.sign(payload);

    return token;
  }
}
