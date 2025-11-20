import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { AuthFactoryService } from './factory/auth.factory';
import { SendOtpDTO } from './dto/sendOTP.dto';
import { ResetPasswordDTO } from './dto/resetPassword.dto';
import { VerifyAccountDTO } from './dto/verifyAccount.dto';
import { LoginDTO } from './dto/login.dto';

@Controller('/auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly authFactoryService: AuthFactoryService,
  ) {}

  @Post('/register')
  async register(@Body() registerDto: RegisterDto) {
    const userEntity =
      await this.authFactoryService.createUser(registerDto);
    const userAdded = await this.authService.register(userEntity);
    return { Message: 'User Created Successfully', Data: userAdded };
  }

  @Patch('/sendOTP')
  async sendOTP(@Body() sendOtpDTO: SendOtpDTO) {
    await this.authService.sendOTP(sendOtpDTO);
    return { Message: 'Otp Sent Successfully' };
  }

  @Patch('/reset-password')
  async resetPassword(@Body() resetPasswordDTO: ResetPasswordDTO) {
    await this.authService.resetPassword(resetPasswordDTO);
    return { Message: 'Password Updated Successfully' };
  }

  @Patch('/verify-account')
  async verifyAccount(@Body() verifyAccountDTO: VerifyAccountDTO) {
    await this.authService.verifyAccount(verifyAccountDTO);
    return { Message: 'Account Verified' };
  }
  @Post('/login')
  async login(@Body() loginDTO: LoginDTO) {
    const user = await this.authService.login(loginDTO);
    return {
      Message: 'User Logged in Successfully',
      Data: user.userExist,
      AccessToken: user.access_token,
    };
  }
}
