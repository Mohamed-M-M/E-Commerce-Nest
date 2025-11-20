import { Types } from "mongoose";

export class Brand {
  name: string;
  slug: string;
  createdBy: Types.ObjectId;
  updatedBy: Types.ObjectId;
  logo?: any;
}
