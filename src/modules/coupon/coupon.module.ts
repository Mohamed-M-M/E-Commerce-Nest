import { Module } from '@nestjs/common';
import { CouponService } from './coupon.service';
import { CouponController } from './coupon.controller';
import { ModelsModule } from 'src/common';
import { CouponFactoryService } from './factory/coupon.factory';

@Module({
  imports: [ModelsModule],
  controllers: [CouponController],
  providers: [CouponService, CouponFactoryService],
})
export class CouponModule {}
