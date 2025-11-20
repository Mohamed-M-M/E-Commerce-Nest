import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { CategoryRepository } from 'src/models';
import slugify from 'slugify';
import { UpdateCategoryDto } from '../dto/update-category.dto';
import { Category } from '../entities/category.entity';

@Injectable()
export class CategoryFactoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}
  createCategory(createCategoryDTO: CreateCategoryDto, user: any) {
    const id = user.id;
    const category = new Category();
    category.name = createCategoryDTO.name;
    category.slug = slugify(createCategoryDTO.name, {
      replacement: '_',
      trim: true,
    });
    category.createdBy = id;
    category.updatedBy = id;
    return category;
  }
  async updateCategory(id: string, updateCategoryDTO: UpdateCategoryDto, user: any) {
    const category = await this.categoryRepository.findbyID(id);
    if (!category) throw new NotFoundException('Category Not Found');
    const newCategory = new Category();
    newCategory.name = updateCategoryDTO.name || category.name;
    newCategory.slug = slugify(updateCategoryDTO.name || category.name, {
      replacement: '_',
      trim: true,
    });
    newCategory.updatedBy = user._id;

    return newCategory;
  }
}
