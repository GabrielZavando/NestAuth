import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Auth } from '../auth/decorators/auth.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() body: CreateUserDto) {
    const { uid, ...data } = body;
    return this.usersService.create(uid, body);
  }

  @Get(':id')
  @Auth({ roles: ['admin_rol', 'edit_rol'] }) // Solo admin y edit rol
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @Auth({ roles: ['admin_rol'], ownership: 'id' }) // Admin o propietario
  async update(@Param('id') id: string, @Body() body: Record<string, any>) {
    return this.usersService.update(id, body);
  }

  @Delete(':id')
  @Auth({ roles: ['admin_rol'] }) // Solo admin
  async remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
