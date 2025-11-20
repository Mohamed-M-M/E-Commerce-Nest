import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Put,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Auth, AuthGuard, Public, Roles, RolesGuard, User } from 'src/common';
import { CategoryFactoryService } from './factory/category.factory';

@Controller('category')
@Auth(['Admin'])
export class CategoryController {
  constructor(
    private readonly categoryService: CategoryService,
    private readonly categoryFactoryService: CategoryFactoryService,
  ) {}

  @Post('/create')
  async create(
    @Body() createCategoryDto: CreateCategoryDto,
    @User() user: any,
  ) {
    const categoryEntity = this.categoryFactoryService.createCategory(
      createCategoryDto,
      user,
    );
    const createdCategory = await this.categoryService.create(categoryEntity);
    return { Message: 'Category Created Successfully', Data: createdCategory };
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id') id: string) {
    const category = await this.categoryService.findOne(id);
    return {Data: category};
  }

  @Put('/update/:id')
  async update(
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
    @User() user: any
  ) {
    const categoryEntity = await this.categoryFactoryService.updateCategory(id ,updateCategoryDto, user);
    const updatedCatgeory = await this.categoryService.update(id, categoryEntity);
    return {Message: "Category Updated Successfully", Data: updatedCatgeory};
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @User() user: any) {
    await this.categoryService.remove(id, user);
    return {Message: "Categroy and its Products were Deleted Successfully"}
  }
}
