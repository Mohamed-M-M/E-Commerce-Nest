import { InjectModel } from '@nestjs/mongoose';
import { AbstractRepository } from '../abstract_repository';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { User } from './user_schema';

@Injectable()
export class UserRepository extends AbstractRepository<User> {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {
    super(userModel);
  }
}
