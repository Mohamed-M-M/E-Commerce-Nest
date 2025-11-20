import { Prop, Schema, SchemaFactory, Virtual } from '@nestjs/mongoose';
import { SchemaTypes, Types } from 'mongoose';
import { DiscountType } from 'src/common/enums/enum';

@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class Product {
  readonly _id: Types.ObjectId;
  @Prop({ type: String, required: true, trim: true })
  name: string;
  @Prop({ type: String, required: true, trim: true })
  slug: string;
  @Prop({ type: String, required: true, trim: true })
  discription: string;
  @Prop({ type: SchemaTypes.ObjectId, ref: 'Category', required: true })
  categoryId: Types.ObjectId;
  @Prop({ type: SchemaTypes.ObjectId, ref: 'Brand', required: true })
  brandId: Types.ObjectId;
  @Prop({ type: SchemaTypes.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;
  @Prop({ type: SchemaTypes.ObjectId, ref: 'User', required: true })
  updatedBy: Types.ObjectId;
  @Prop({ type: Number, required: true, min: 1 })
  price: number;
  @Virtual({
    get: function (this: Product) {
      if (this.discountType == DiscountType.fixedAmount)
        return this.price - this.discountAmount;
      return this.price - (this.price * this.discountAmount) / 100;
    },
  })
  finalPrice: number;
  @Prop({ type: Number, default: 0, min: 0 })
  discountAmount: number;
  @Prop({ type: String, enum: DiscountType, default: DiscountType.fixedAmount })
  discountType: DiscountType;
  @Prop({ type: Number, required: true, default: 1, min: 0 })
  stock: number;
  @Prop({ type: Number, required: true, min: 0 })
  sold: number;
  @Prop({ type: [String] })
  colors: string[];
  @Prop({ type: [String] })
  size: string[];

  logo?: any;
}

export const productSchema = SchemaFactory.createForClass(Product);
