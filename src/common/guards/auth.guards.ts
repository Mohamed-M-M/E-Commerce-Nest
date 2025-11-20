import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { UserRepository } from 'src/models/common/user_repository';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      const request = context.switchToHttp().getRequest();
      const payload = this.jwtService.verify<{
        _id: string;
      }>(request.headers.access_token, { secret: process.env.TOKEN_KEY });
      console.log(payload);

      const user = await this.userRepository.getOne({ _id: payload._id });
      console.log(user);

      if (!user) throw new UnauthorizedException("User Doesn't Exist");

      request.user = user;
      return true;
    } catch (error) {
      throw new UnauthorizedException(error.message);
    }
  }
}
