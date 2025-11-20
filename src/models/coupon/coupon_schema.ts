import { Prop, Schema, SchemaFactory, Virtual } from '@nestjs/mongoose';
import { SchemaTypes, Types } from 'mongoose';
import { DiscountType } from 'src/common/enums/enum';

@Schema({ timestamps: true })
export class UsedBy {
  customerId: Types.ObjectId;
  count: number;
}

@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class Coupon {
  readonly _id: Types.ObjectId;
  @Prop({ type: String, required: true, trim: true })
  code: string;
  @Prop({ type: Date, required: true })
  fromDate: Date;
  @Prop({ type: Date, required: true })
  toDate: Date;
  @Prop({ type: Number, default: 0, min: 0 })
  discountAmount: number;
  @Prop({ type: String, enum: DiscountType, default: DiscountType.fixedAmount })
  discountType: DiscountType;
  @Prop({ type: Boolean, default: true })
  active: boolean;
  @Prop({ type: UsedBy })
  usedBy: UsedBy[];
  @Prop({ type: [UsedBy] })
  assignedTo: UsedBy[];
  @Prop({ type: SchemaTypes.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;
  @Prop({ type: SchemaTypes.ObjectId, ref: 'User', required: true })
  updatedBy: Types.ObjectId;
}

export const couponSchema = SchemaFactory.createForClass(Coupon);
