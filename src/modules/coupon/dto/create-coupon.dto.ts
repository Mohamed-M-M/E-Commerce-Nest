import { Transform } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsString,
  Length,
  MinDate,
} from 'class-validator';
import { Types } from 'mongoose';
import { DiscountType } from 'src/common/enums/enum';

export class CreateCouponDto {
  @IsNotEmpty()
  @IsString()
  @Length(5, 5)
  code: string;
  @IsNotEmpty()
  @IsDate()
  @MinDate(new Date(Date.now() - 24 * 60 * 60 * 1000))
  @Transform(({ value }) => new Date(value))
  fromDate: Date;
  @IsNotEmpty()
  @IsDate()
  @MinDate(new Date(Date.now() - 24 * 60 * 60 * 1000))
  @Transform(({ value }) => new Date(value))
  toDate: Date;
  @IsNotEmpty()
  @IsNumber()
  discountAmount: number;
  @IsNotEmpty()
  @IsString()
  @IsEnum(DiscountType)
  discountType: DiscountType;
  @IsNotEmpty()
  @IsBoolean()
  active: boolean;
  @IsNotEmpty()
  @IsArray()
  @IsMongoId({ each: true })
  assignedTo: Types.ObjectId[];
}
