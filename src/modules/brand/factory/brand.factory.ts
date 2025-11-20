import { Injectable, NotFoundException } from '@nestjs/common';
import slugify from 'slugify';
import { UpdateBrandDto } from '../dto/update-brand.dto';
import { CreateBrandDto } from '../dto/create-brand.dto';
import { BrandRepository } from 'src/models';
import { Brand } from '../entities/brand.entity';



@Injectable()
export class BrandFactoryService {
  constructor(private readonly BrandRepository: BrandRepository) {}
  createBrand(createBrandDTO: CreateBrandDto, user: any) {
    const id = user.id;
    const brand = new Brand();
    brand.name = createBrandDTO.name;
    brand.slug = slugify(createBrandDTO.name, {
      replacement: '_',
      trim: true,
    });
    brand.createdBy = id;
    brand.updatedBy = id;
    return brand;
  }
  
  async updateBrand(id: string, updateBrandDTO: UpdateBrandDto, user: any) {
    const brand = await this.BrandRepository.findbyID(id);
    if (!brand) throw new NotFoundException('Brand Not Found');
    const newBrand = new Brand();
    newBrand.name = updateBrandDTO.name || Brand.name;
    newBrand.slug = slugify(updateBrandDTO.name || Brand.name, {
      replacement: '_',
      trim: true,
    });
    newBrand.updatedBy = user._id;

    return newBrand;
  }
}
