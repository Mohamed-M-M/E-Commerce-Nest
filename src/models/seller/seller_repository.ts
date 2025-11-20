import { InjectModel } from '@nestjs/mongoose';
import { AbstractRepository } from '../abstract_repository';
import { Seller } from './seller_schema';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';

@Injectable()
export class SellerRepository extends AbstractRepository<Seller> {
  constructor(@InjectModel(Seller.name) private readonly sellerModel: Model<Seller>) {
    super(sellerModel);
  }
}
