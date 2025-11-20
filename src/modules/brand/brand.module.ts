import { Module } from '@nestjs/common';
import { BrandService } from './brand.service';
import { BrandController } from './brand.controller';
import { AdminRepository, SellerRepository } from 'src/models';
import { ModelsModule } from 'src/common/modules/models_module';
import { BrandFactoryService } from './factory/brand.factory';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [ModelsModule],
  controllers: [BrandController],
  providers: [BrandService, BrandFactoryService],
})
export class BrandModule {}
