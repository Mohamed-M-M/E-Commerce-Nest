import { Types } from 'mongoose';
import { DiscountType } from 'src/common/enums/enum';

export class Product {
  readonly _id: Types.ObjectId;
  name: string;
  slug: string;
  discription: string;
  categoryId: Types.ObjectId;
  brandId: Types.ObjectId;
  createdBy: Types.ObjectId;
  updatedBy: Types.ObjectId;
  price: number;
  discountAmount?: number;
  discountType?: DiscountType;
  stock?: number;
  sold: number;
  colors: string[];
  size: string[];
  logo?: any;
}
