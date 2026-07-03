import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post()
    async create(@Body() dto: CreateUserDto) {
        return await this.usersService.create(dto);
    }

    @Get()
    async findAll() {
        return await this.usersService.findAll();
    }

    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number, 
        @Body() dto: UpdateUserDto
    ) {
        return await this.usersService.update(id, dto);
    }

    @Delete('id')
    async delete(
        @Param('id', ParseIntPipe) id: number
    ) {
        return await this.usersService.delete(id);
    }
}
