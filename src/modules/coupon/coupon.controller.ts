import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { CouponService } from './coupon.service';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';
import { CouponFactoryService } from './factory/coupon.factory';
import { Auth, Public, User } from 'src/common';

@Controller('coupon')
@Auth(['Seller', 'Admin'])
export class CouponController {
  constructor(
    private readonly couponService: CouponService,
    private readonly couponFactoryService: CouponFactoryService,
  ) {}

  @Post('/create')
  async create(@Body() createCouponDto: CreateCouponDto, @User() user: any) {
    const couponEntity = this.couponFactoryService.createCoupon(
      createCouponDto,
      user,
    );
    const createdCoupon = await this.couponService.create(couponEntity, user);
    return { Message: 'Coupon Created Successfully', Data: createdCoupon };
  }

  @Get()
  findAll() {
    return this.couponService.findAll();
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: string) {
    const coupon = await this.couponService.findOne(id);
    return {Data: coupon};
  }

  @Put('/update/:id')
  async update(
    @Param('id') id: string,
    @Body() updateCouponDto: UpdateCouponDto,
    @User() user: any,
  ) {
    const couponEntity = await this.couponFactoryService.updateCoupon(
      id,
      updateCouponDto,
      user,
    );
    const updatedCoupon = await this.couponService.update(
      id,
      couponEntity,
      user,
    );
    return { Message: 'Coupon Updated Successfully', Data: updatedCoupon };
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.couponService.remove(+id);
  }
}
