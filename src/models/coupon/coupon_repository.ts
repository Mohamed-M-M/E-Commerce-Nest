import { InjectModel } from '@nestjs/mongoose';
import { AbstractRepository } from '../abstract_repository';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Coupon } from './coupon_schema';

@Injectable()
export class CouponRepository extends AbstractRepository<Coupon> {
  constructor(@InjectModel(Coupon.name) private readonly couponModel: Model<Coupon>) {
    super(couponModel);
  }
}
