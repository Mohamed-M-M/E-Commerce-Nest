import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { User } from 'src/models';
import { generateOTP, sendMail } from 'src/common';
import { SendOtpDTO } from './dto/sendOTP.dto';
import { ResetPasswordDTO } from './dto/resetPassword.dto';
import { VerifyAccountDTO } from './dto/verifyAccount.dto';
import { LoginDTO } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UserRepository } from 'src/models/common/user_repository';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly userReporsitory: UserRepository,
    private readonly jwtService: JwtService,
  ) {}
  async register(user: User) {
    const userExist = await this.userReporsitory.getOne({
      email: user.email,
    });
    if (userExist) {
      throw new ConflictException('User Already Exist');
    }

    const userAdded = await this.userReporsitory.create(user);

    // sendMail({
    //   to: user.email,
    //   subject: 'confirm Email',
    //   text: `Your OTP is ${user.otp}`,
    // });

    return userAdded;
  }

  async sendOTP(sendOtpDTO: SendOtpDTO) {
    const userExist = await this.userReporsitory.getOne({
      email: sendOtpDTO.email,
    });

    if (!userExist) throw new NotFoundException("Email Doesn't Exists");

    const { otp, otpExpiry } = generateOTP();

    await this.userReporsitory.updateOne(
      { email: sendOtpDTO.email },
      { otp: otp, otpExpiry: otpExpiry },
    );

    // await sendMail({to: userExist.email, subject: "Verify Account", text: `Your OTP is ${otp}`});
  }

  async resetPassword(resetPasswordDTO: ResetPasswordDTO) {
    const userExist = await this.userReporsitory.getOne({
      email: resetPasswordDTO.email,
    });

    if (!userExist) throw new NotFoundException("Email Doesn't Exists");
    if (
      userExist.otp != resetPasswordDTO.otp ||
      userExist.otpExpiry < new Date()
    )
      throw new ConflictException('Invalid OTP');
    await this.userReporsitory.updateOne(
      { email: userExist.email },
      { password: resetPasswordDTO.password },
    );
  }
  async verifyAccount(verifyAccountDTO: VerifyAccountDTO) {
    const userExist = await this.userReporsitory.getOne({
      email: verifyAccountDTO.email,
    });

    if (!userExist) throw new NotFoundException("Email Doesn't Exists");
    await this.userReporsitory.updateOne(
      { email: userExist.email },
      { isVerified: true, $unset: { otp: '', otpExpiry: '' } },
    );
  }

  async login(loginDTO: LoginDTO) {
    const userExist = await this.userReporsitory.getOne({
      email: loginDTO.email,
    });

    if (!userExist) throw new UnauthorizedException('Invalid Credentials');
    if (userExist.isVerified == false)
      throw new UnauthorizedException('User is Unverified');
    const rightPassword = await bcrypt.compare(
      loginDTO.password,
      userExist.password,
    );
    if (!rightPassword) throw new UnauthorizedException('Invalid Credentials');
    const access_token = this.jwtService.sign(
      { _id: userExist._id },
      { secret: process.env.TOKEN_KEY },
    );

    return { access_token, userExist };
  }
}
