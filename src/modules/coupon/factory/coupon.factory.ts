import { Injectable, NotFoundException } from '@nestjs/common';
import slugify from 'slugify';
import { Coupon } from '../entities/coupon.entity';
import { CreateCouponDto } from '../dto/create-coupon.dto';
import { UpdateCouponDto } from '../dto/update-coupon.dto';
import { CouponRepository } from 'src/models/coupon/coupon_repository';
import { DiscountType } from 'src/common/enums/enum';
import { UsedBy } from 'src/models';

@Injectable()
export class CouponFactoryService {
  constructor(private readonly couponRepository: CouponRepository) {}
  createCoupon(createCouponDTO: CreateCouponDto, user: any) {;
    const coupon = new Coupon();
    coupon.code = createCouponDTO.code;
    coupon.fromDate = createCouponDTO.fromDate;
    coupon.toDate = createCouponDTO.toDate;
    coupon.active = true;
    coupon.discountAmount = createCouponDTO.discountAmount;
    coupon.discountType = createCouponDTO.discountType;
    coupon.assignedTo = createCouponDTO.assignedTo.map((id) => ({
      customerId: id,
      count: 0,
    }));
    coupon.createdBy = user.id;
    coupon.updatedBy = user.id;
    return coupon;
  }
  async updateCoupon(id: string, updateCouponDTO: UpdateCouponDto, user: any) {
    const coupon = await this.couponRepository.findbyID(id);
    if (!coupon) throw new NotFoundException('Coupon Not Found');

    coupon.code = updateCouponDTO.code as string;
    coupon.fromDate = updateCouponDTO.fromDate as Date;
    coupon.toDate = updateCouponDTO.toDate as Date;
    coupon.active = true;
    coupon.discountAmount = updateCouponDTO.discountAmount as number;
    coupon.discountType = updateCouponDTO.discountType as DiscountType;
    coupon.assignedTo = (updateCouponDTO.assignedTo ?? []).map((id) => ({
      customerId: id,
      count: 0,
    }));
    coupon.updatedBy = user._id;

    return coupon;
  }
}
