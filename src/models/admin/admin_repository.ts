import { InjectModel } from '@nestjs/mongoose';
import { AbstractRepository } from '../abstract_repository';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Admin } from './admin_schema';

@Injectable()
export class AdminRepository extends AbstractRepository<Admin> {
  constructor(@InjectModel(Admin.name) private readonly adminModel: Model<Admin>) {
    super(adminModel);
  }
}
