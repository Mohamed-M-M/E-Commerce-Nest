import { createParamDecorator, SetMetadata } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ExecutionContextHost } from '@nestjs/core/helpers/execution-context-host';


export const User = createParamDecorator(
  (data: string, context: ExecutionContextHost) => {
    const request = context.switchToHttp().getRequest();
    if (data) return request.user.data;
    else return request.user;
  },
);
