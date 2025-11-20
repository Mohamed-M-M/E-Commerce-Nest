import { Module } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryController } from './category.controller';
import { ModelsModule } from 'src/common/modules/models_module';
import { CategoryFactoryService } from './factory/category.factory';
import { JwtService } from '@nestjs/jwt';

@Module({
  imports: [ModelsModule],
  controllers: [CategoryController],
  providers: [CategoryService, CategoryFactoryService],
})
export class CategoryModule {}
