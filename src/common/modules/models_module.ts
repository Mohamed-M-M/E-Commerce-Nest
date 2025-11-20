import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, userSchema } from '../../models/common/user_schema';
import {
  Customer,
  customerSchema,
} from '../../models/customer/customer_schema';
import { Admin, adminSchema } from '../../models/admin/admin_schema';
import { Seller, sellerSchema } from '../../models/seller/seller_schema';
import { CustomerRepository } from '../../models/customer/customer_repository';
import { SellerRepository } from '../../models/seller/seller_repository';
import { AdminRepository } from '../../models/admin/admin_repository';
import { CategoryRepository } from '../../models/category/category_repository';
import {
  Category,
  categorySchema,
} from '../../models/category/category_schema';
import { UserRepository } from 'src/models/common/user_repository';
import { Brand, brandSchema } from 'src/models/brand/brand_schema';
import { BrandRepository } from 'src/models/brand/brand_repository';
import { JwtService } from '@nestjs/jwt';
import { Product, ProductRepository, productSchema } from 'src/models';
import { ProductService } from 'src/modules/product/product.service';
import { CategoryService } from 'src/modules/category/category.service';
import { BrandService } from 'src/modules/brand/brand.service';
import { CouponRepository } from 'src/models/coupon/coupon_repository';
import { Coupon, couponSchema } from 'src/models/coupon/coupon_schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: userSchema,
        discriminators: [
          { name: Customer.name, schema: customerSchema },
          { name: Admin.name, schema: adminSchema },
          { name: Seller.name, schema: sellerSchema },
        ],
      },
      {
        name: Category.name,
        schema: categorySchema,
      },
      {
        name: Brand.name,
        schema: brandSchema,
      },
      {
        name: Product.name,
        schema: productSchema,
      },
      {
        name: Coupon.name,
        schema: couponSchema,
      },
    ]),
  ],
  providers: [
    CustomerRepository,
    SellerRepository,
    AdminRepository,
    CategoryRepository,
    UserRepository,
    BrandRepository,
    ProductRepository,
    ProductService,
    BrandService,
    CategoryService,
    JwtService,
    CouponRepository,
  ],
  exports: [
    MongooseModule,
    CustomerRepository,
    SellerRepository,
    AdminRepository,
    CategoryRepository,
    UserRepository,
    BrandRepository,
    ProductRepository,
    ProductService,
    BrandService,
    CategoryService,
    JwtService,
    CouponRepository,
  ],
})
export class ModelsModule {}
