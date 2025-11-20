import { RegisterDto } from "../dto/register.dto"
import * as bcrypt from 'bcrypt';
import { generateOTP} from "src/common";
import { Injectable } from "@nestjs/common";
import { User } from "../entities/user.entity";

@Injectable()
export class AuthFactoryService{
    async createUser(registerDTO: RegisterDto)
    {
        const user = new User()
        const {otp, otpExpiry} = generateOTP();
        user.userName = registerDTO.userName;
        user.email = registerDTO.email;
        user.password = await bcrypt.hash(registerDTO.password, 10);
        user.phoneNumber = registerDTO.phoneNumber;
        user.role = registerDTO.role || 'Customer';
        user.dob = registerDTO.dob as unknown as Date;
        user.otp = otp;
        user.otpExpiry = otpExpiry;
        user.isVerified = false;

        return user;
    }
}