import {
  IsArray,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Types } from 'mongoose';
import { DiscountType } from 'src/common/enums/enum';

export class CreateProductDto {
  @IsNotEmpty()
  @IsString()
  name: string;
  @IsNotEmpty()
  @IsString()
  discription: string;
  @IsNotEmpty()
  @IsMongoId()
  categoryId: Types.ObjectId;
  @IsNotEmpty()
  @IsMongoId()
  brandId: Types.ObjectId;
  @IsNotEmpty()
  @IsNumber()
  price: number;
  @IsNumber()
  @IsOptional()
  discountAmount?: number;
  @IsString()
  @IsOptional()
  @IsEnum(DiscountType)
  discountType?: DiscountType;
  @IsNumber()
  @IsOptional()
  stock?: number;
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  colors: string[];
  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  size: string[];
  logo?: any;
}
