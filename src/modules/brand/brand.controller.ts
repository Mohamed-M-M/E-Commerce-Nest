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
import { BrandService } from './brand.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { Auth, Public, User } from 'src/common';
import { BrandFactoryService } from './factory/brand.factory';

@Controller('brand')
@Auth(['Admin'])
export class BrandController {
  constructor(
    private readonly brandService: BrandService,
    private readonly brandFactoryService: BrandFactoryService,
  ) {}

  @Post('/create')
  async create(@Body() createBrandDto: CreateBrandDto, @User() user: any) {
    const brandEntity = this.brandFactoryService.createBrand(
      createBrandDto,
      user,
    );
    const createdBrand = await this.brandService.create(brandEntity);
    return { Message: 'Brand Created Successfully', Data: createdBrand };
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: string) {
    const brand = await this.brandService.findOne(id);
    return { Data: brand };
  }

  @Put('/update/:id')
  async update(
    @Param('id') id: string,
    @Body() updateBrandDto: UpdateBrandDto,
    @User() user: any,
  ) {
    const brandEntity = await this.brandFactoryService.updateBrand(
      id,
      updateBrandDto,
      user,
    );
    const updatedBrand = await this.brandService.update(
      id,
      brandEntity,
    );
    return { Message: 'Brand Updated Successfully', Data: updatedBrand };
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @User() user: any) {
    await this.brandService.remove(id, user);
    return {Message: "Brand and its Products were Deleted Successfully"}
  }
}
