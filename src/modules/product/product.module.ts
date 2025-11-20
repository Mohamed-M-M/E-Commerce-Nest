import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { AdminRepository, SellerRepository } from 'src/models';
import { ModelsModule } from 'src/common/modules/models_module';
import { ProductFactoryService } from './factory/product.factory';

@Module({
  imports: [ModelsModule],
  controllers: [ProductController],
  providers: [ProductService, ProductFactoryService],
})
export class ProductModule {}
