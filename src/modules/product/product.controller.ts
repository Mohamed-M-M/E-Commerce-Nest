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
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Auth, Public, User } from 'src/common';
import { ProductFactoryService } from './factory/product.factory';

@Controller('product')
@Auth(['Admin', 'Seller'])
export class ProductController {
  constructor(
    private readonly productService: ProductService,
    private readonly productFactoryService: ProductFactoryService,
  ) {}

  @Post('/create')
  async create(@Body() createProductDto: CreateProductDto, @User() user: any) {
    const productEntity = this.productFactoryService.createProduct(
      createProductDto,
      user,
    )
        const createdProduct = await this.productService.create(productEntity, user);
    return { Message: 'Product Created Successfully', Data: createdProduct };
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: string) {
    const product = await this.productService.findOne(id);
    return {Data: product};
  }

 @Put('/update/:id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
    @User() user: any
  ) {
    const ProductEntity = await this.productFactoryService.updateProduct(id ,updateProductDto, user);
    const updatedProduct = await this.productService.update(id, ProductEntity, user);
    return {Message: "Product Updated Successfully", Data: updatedProduct};
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.remove(id);
  }
}
