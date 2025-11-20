import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { Brand } from './entities/brand.entity';
import { BrandRepository } from 'src/models';

@Injectable()
export class BrandService {
  constructor(private readonly brandRepository: BrandRepository) {}

  async create(brandEntity: Brand) {
    const brandExist = await this.brandRepository.getOne({
      slug: brandEntity.slug,
    });
    if (brandExist) throw new ConflictException('Brand Already Exists');
    const createdbrand = await this.brandRepository.create(brandEntity);
    return createdbrand;
  }

  async update(id: string, brand: Partial<Brand>) {
    const brandExist = this.brandRepository.findbyID(id);
    if (!brandExist) throw new NotFoundException('Brand Not found');
    const slugExists = await this.brandRepository.getOne({
      slug: brand.slug,
      _id: { $ne: id },
    });
    if (slugExists) throw new ConflictException('Brand Name Already Exists');

    const updatedBrand = await this.brandRepository.updateOne(
      { _id: id },
      { name: brand.name, slug: brand.slug },
    );
    return updatedBrand;
  }

  async findOne(id: string) {
    const brand = await this.brandRepository.getOne(
      { _id: id },
      {},
      { populate: [{ path: 'createdBy' }, { path: 'updatedBy' }, {path: "products"}] },
    );
    if (!brand) throw new NotFoundException("Brand Doesn't Exist");
    return brand;
  }

  async remove(id: string, user: any) {
    const brandExist = this.brandRepository.findbyID(id);
    if (!brandExist) throw new NotFoundException('Brand Not found');
    await this.brandRepository.deleteOne({_id: id});
  }
}
