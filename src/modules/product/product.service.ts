import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { ProductRepository } from 'src/models';
import { CategoryService } from '../category/category.service';
import { BrandService } from '../brand/brand.service';

@Injectable()
export class ProductService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly categoryService: CategoryService,
    private readonly brandService: BrandService,
  ) {}

  async create(productEntity: Product, user: any) {
    const productExist = await this.productRepository.getOne({
      slug: productEntity.slug,
    });
    await this.brandService.findOne(productEntity.brandId as unknown as string);
    await this.categoryService.findOne(
      productEntity.categoryId as unknown as string,
    );

    if (productExist)
      this.update(productExist.id, productEntity, user)
    const createdProduct = await this.productRepository.create(productEntity);
    return createdProduct;
  }

  async update(id: string, product: Product, user) {
    const productExist = await this.productRepository.getOne({_id: id, createdBy: user.id});
    if (!productExist) throw new NotFoundException('Product Not found');
    console.log(productExist);
    

    const updatedProduct = await this.productRepository.updateOne(
      { _id: id },
      product
    );
    return updatedProduct;
  }

  async findOne(id: string) {
    const product = await this.productRepository.getOne(
      { _id: id },
      {},
      {
        populate: [
          { path: 'createdBy' },
          { path: 'updatedBy' },
          { path: 'categoryId' },
          { path: 'brandId' },
        ],
      },
    );
    if (!product) throw new NotFoundException("Product Doesn't Exist");
    return product;
  }

  remove(id: string) {
    return `This action removes a #${id} Product`;
  }
}
