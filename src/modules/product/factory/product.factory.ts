import { Injectable, NotFoundException } from '@nestjs/common';
import slugify from 'slugify';
import { ProductRepository } from 'src/models/product/product_repository';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { Product } from '../entities/product.entity';
import { Types } from 'mongoose';
import { DiscountType } from 'src/common/enums/enum';

@Injectable()
export class ProductFactoryService {
  constructor(private readonly productRepository: ProductRepository) {}
  createProduct(createProductDTO: CreateProductDto, user: any) {
    const id = user.id;
    const product = new Product();
    product.name = createProductDTO.name;
    product.slug = slugify(createProductDTO.name, {
      replacement: '_',
      trim: true,
    });
    product.discription = createProductDTO.discription;
    product.brandId = createProductDTO.brandId;
    product.categoryId = createProductDTO.categoryId;
    product.createdBy = id;
    product.updatedBy = id;
    product.price = createProductDTO.price;
    product.discountAmount = createProductDTO.discountAmount;
    product.discountType = createProductDTO.discountType;
    product.stock = createProductDTO.stock;
    product.size = createProductDTO.size;
    product.colors = createProductDTO.colors;
    product.sold = 0;
    return product;
  }
  async updateProduct(
    id: string,
    updateProductDTO: UpdateProductDto,
    user: any,
  ) {
    const product = await this.productRepository.findbyID(id);
    if (!product) throw new NotFoundException('Product Not Found');
    const newProduct = new Product();
    newProduct.name = updateProductDTO.name as string;
    newProduct.slug = slugify(updateProductDTO.name as string, {
      replacement: '_',
      trim: true,
    });
    newProduct.discription = updateProductDTO.discription as string;
    newProduct.brandId = updateProductDTO.brandId as Types.ObjectId;
    newProduct.categoryId = updateProductDTO.categoryId as Types.ObjectId;
    newProduct.createdBy = user.id;
    newProduct.updatedBy = user.id;
    newProduct.price = updateProductDTO.price as number;
    newProduct.discountAmount = updateProductDTO.discountAmount as number;
    newProduct.discountType = updateProductDTO.discountType as DiscountType;
    newProduct.stock = updateProductDTO.stock as number;
    newProduct.size = updateProductDTO.size as Array<string>;
    newProduct.colors = updateProductDTO.colors as Array<string>;

    return newProduct;
  }
}
