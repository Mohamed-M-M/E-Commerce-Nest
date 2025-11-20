import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';
import { CouponRepository } from 'src/models';
import { Coupon } from './entities/coupon.entity';

@Injectable()
export class CouponService {
  constructor(private readonly couponRepository: CouponRepository) {}

  async create(coupon: Coupon, user) {
    const couponExist = await this.couponRepository.getOne({
      code: coupon.code,
    });
    if (couponExist) throw new ConflictException('Coupon Already Exists');
    const createdCoupon = this.couponRepository.create(coupon);
    return createdCoupon;
  }

  findAll() {
    return `This action returns all coupon`;
  }

  async findOne(id: string) {
    const coupon = await this.couponRepository.getOne({ _id: id });
    if (!coupon) throw new NotFoundException("Coupon Doesn't Exist");
    return coupon;
  }

  async update(id: string, coupon: Coupon, user) {
    const couponExist = await this.couponRepository.getOne({
      _id: id,
      createdBy: user.id,
    });
    if (!couponExist) throw new NotFoundException('Coupon Not found');
    console.log(couponExist);

    const updatedCoupon = await this.couponRepository.updateOne(
      { _id: id },
      coupon,
    );
    return updatedCoupon;
  }

  remove(id: number) {
    return `This action removes a #${id} coupon`;
  }
}
