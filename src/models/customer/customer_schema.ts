import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({
  timestamps: true,
  discriminatorKey: 'role',
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class Customer {
  readonly _id: Types.ObjectId;
  userName: string;
  email: string;
  password: string;
  phoneNumber: string;
  dob: Date;
  role: string;
  otp: string;
  otpExpiry: Date;
  isVerified: boolean;
}

export const customerSchema = SchemaFactory.createForClass(Customer);
