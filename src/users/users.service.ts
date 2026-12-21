
import {
  Injectable,
  ConflictException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';

import { User, UserDocument } from './entities/user.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async create(createUserDto: CreateUserDto) {

    const existingEmail = await this.userModel.findOne({
      email: createUserDto.email,
    });

    if (existingEmail) {
      throw new ConflictException('Email already exists');
    }

    const existingUsername = await this.userModel.findOne({
      username: createUserDto.username,
    });

    if (existingUsername) {
      throw new ConflictException('Username already exists');
    }

    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      10,
    );

    const newUser = new this.userModel({
      ...createUserDto,
      password: hashedPassword,
      role: 'student',
      profilePicture: 'default-profile.png',
    });

    const savedUser = await newUser.save();

    const {
      password: removedPassword,
      ...safeUser
    } = savedUser.toObject();

    return safeUser;
  }
}
