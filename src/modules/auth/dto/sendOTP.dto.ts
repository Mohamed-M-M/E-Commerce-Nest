import { IsEmail, IsNotEmpty } from "class-validator";

export class SendOtpDTO {
    @IsNotEmpty()
    @IsEmail()
    email: string;
}
