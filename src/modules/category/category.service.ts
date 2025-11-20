import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';
import { CategoryRepository } from 'src/models/category/category_repository';
import { NotFoundError } from 'rxjs';

@Injectable()
export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async create(categoryEntity: Category) {
    const categoryExist = await this.categoryRepository.getOne({
      slug: categoryEntity.slug,
    });
    if (categoryExist) throw new ConflictException('Category Already Exists');
    const createdCategory =
      await this.categoryRepository.create(categoryEntity);
    return createdCategory;
  }

  async update(id: string, category: Partial<Category>) {
    const categoryExist = this.categoryRepository.findbyID(id);
    if (!categoryExist) throw new NotFoundException('Category Not found');
    const slugExists = await this.categoryRepository.getOne({
      slug: category.slug,
      _id: { $ne: id },
    });
    if (slugExists) throw new ConflictException('Category Name Already Exists');

    const updatedCategory = await this.categoryRepository.updateOne(
      { _id: id },
      { name: category.name, slug: category.slug },
    );
    return updatedCategory;
  }

  async findOne(id: string) {
    const categroy = await this.categoryRepository.getOne(
      { _id: id },
      {},
      {
        populate: [
          { path: 'createdBy' },
          { path: 'updatedBy' },
          { path: 'products' },
        ],
      },
    );
    if (!categroy) throw new NotFoundException("Category Doesn't Exist");
    return categroy;
  }

  async remove(id: string, user: any) {
    const categoryExist = this.categoryRepository.findbyID(id);
    if (!categoryExist) throw new NotFoundException('Category Not found');
    await this.categoryRepository.deleteOne({ _id: id });
  }
}
