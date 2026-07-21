import {
  Controller,
  Post,
  HttpCode,
  HttpStatus,
  Body,
  Param,
  Patch,
  ParseUUIDPipe,
  Get,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UserResponseDto } from './dtos/user-response.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { User } from './entities/user.entity';
import { SoftRestoreUserResponseDto } from './dtos/soft-restore-user-response.sto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // create user
  @Post()
  @HttpCode(HttpStatus.CREATED)
  createUser(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    return this.usersService.createUser(createUserDto);
  }

  // update user
  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  updateUser(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return this.usersService.updateUser(id, updateUserDto);
  }

  // soft delete user
  @Patch(':id/soft-delete')
  @HttpCode(HttpStatus.OK)
  async softDeleteUser(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<SoftRestoreUserResponseDto> {
    return this.usersService.softDeleteUser(id);
  }

  // restore soft deleted user
  @Patch(':id/restore-soft-delete')
  @HttpCode(HttpStatus.OK)
  async restoreSoftDeletedUser(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<SoftRestoreUserResponseDto> {
    return this.usersService.restoreSoftDeletedUser(id);
  }

  // hard delete user
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUser(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.usersService.deleteUser(id);
  }

  // find all
  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<User[]> {
    return this.usersService.findAll();
  }

  // find by id
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<UserResponseDto> {
    const user = await this.usersService.findById(id);
    return user;
  }
}
