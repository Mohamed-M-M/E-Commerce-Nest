import { Types } from 'mongoose';
import { DiscountType } from 'src/common/enums/enum';
import { UsedBy } from 'src/models';

export class Coupon {
  code: string;
  fromDate: Date;
  toDate: Date;
  discountAmount: number;
  discountType: DiscountType;
  active: boolean;
  assignedTo: UsedBy[];
  createdBy: Types.ObjectId;
  updatedBy: Types.ObjectId;
}
