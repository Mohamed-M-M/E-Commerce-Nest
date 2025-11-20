import { InjectModel } from '@nestjs/mongoose';
import { AbstractRepository } from '../abstract_repository';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Brand } from './brand_schema';

@Injectable()
export class BrandRepository extends AbstractRepository<Brand> {
  constructor(@InjectModel(Brand.name) private readonly brandModel: Model<Brand>) {
    super(brandModel);
  }
}
