import { Transform } from "class-transformer";
import { IsDate, IsEmail, IsNotEmpty, isString, IsString } from "class-validator";

export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    userName: string;
    @IsNotEmpty()
    @IsString()
    password: string;
    @IsNotEmpty()
    @IsEmail()
    email: string;
    @IsDate()
    @IsNotEmpty()
    @Transform((value)=>{return new Date()})
    dob: string;
    @IsString()
    @IsNotEmpty()
    phoneNumber: string;
    role?: string
}
