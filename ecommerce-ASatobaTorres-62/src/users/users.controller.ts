import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Put,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { usersService } from './users.service';
import { ExcludePasswordInterceptor } from 'src/interceptors/exclude-password.interceptor';
import { AuthGuard } from 'src/auth/auth.guard';
import { Users } from './entities/user.entity';
import { Roles } from 'src/decorators/roles.decorator';
import { Role } from 'src/roles.enum';
import { RolesGuard } from 'src/auth/roles.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
@UseInterceptors(ExcludePasswordInterceptor)
@Controller('users')
export class usersController {
  constructor(private readonly usersService: usersService) {}

  @ApiBearerAuth('access-token')
  @Get() //ruta exclusiva para ADMIN
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  findAll(@Query('page') page: string, @Query('limit') Limit: string) {
    if (Limit && page) {
      return this.usersService.findAll(+page, +Limit);
    }
    return this.usersService.findAll(1, 4);
  }

  // @Get()
  // findAll(@Query('page') page: string, @Query('limit') Limit: string): Users[] {
  //   if (Limit && page) {
  //     return this.usersService.findAll(+page, +Limit);
  //   }
  //   return this.usersService.findAll(1, 4);
  // }

  @ApiBearerAuth('access-token')
  @Get(':id')
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  findById(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.findById(id);
  }

  @ApiBearerAuth('access-token')
  @Delete(':id')
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  delete(@Param('id') id: string) {
    return this.usersService.delete(id);
  }

  @ApiBearerAuth('access-token')
  @Put(':id')
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  async update(@Param('id') id: string, @Body() user: Partial<Users>) {
    const updatedUser = await this.usersService.update(id, user);
    return {
      message: 'Usuario actualizado correctamente',
      data: updatedUser,
    };
  }
}
