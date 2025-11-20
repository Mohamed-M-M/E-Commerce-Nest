import { Types } from "mongoose";

export class User {
    readonly _id: Types.ObjectId
    userName: string
    email: string
    password: string
    phoneNumber: string
    role: string
    dob: Date;
    otp: string;
    otpExpiry: Date;
    isVerified: false;

}
