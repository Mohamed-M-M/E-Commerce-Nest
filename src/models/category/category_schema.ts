import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { model, Model, SchemaTypes, Types } from 'mongoose';
import { Product } from '../product/product_schema';
import { ProductModel } from '../product/product_repository';

@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class Category {
  readonly _id: Types.ObjectId;
  @Prop({ type: String, required: true, unique: true, trim: true })
  name: string;
  @Prop({ type: String, required: true, unique: true, trim: true })
  slug: string;
  @Prop({ type: SchemaTypes.ObjectId, ref: 'Admin', required: true })
  createdBy: Types.ObjectId;
  @Prop({ type: SchemaTypes.ObjectId, ref: 'Admin', required: true })
  updatedBy: Types.ObjectId;
  logo?: any;
  products: Product;
}

export const categorySchema = SchemaFactory.createForClass(Category);

categorySchema.virtual("products", {
    localField: "_id",
    foreignField: "categoryId",
    ref: "Product"
});

// categorySchema.pre("deleteOne", async function (next) {
//     const filter = this.getFilter();
//     console.log(filter);
    
//     await ProductModel.deleteMany({categoryId: filter._id});

//     next();
// });