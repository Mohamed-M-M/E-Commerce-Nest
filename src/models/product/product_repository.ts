import { InjectModel } from '@nestjs/mongoose';
import { AbstractRepository } from '../abstract_repository';
import { model, Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Product, productSchema } from './product_schema';

@Injectable()
export class ProductRepository extends AbstractRepository<Product> {
  constructor(@InjectModel(Product.name) private readonly productModel: Model<Product>) {
    super(productModel);
  }
}

export const ProductModel = model('Product', productSchema);
