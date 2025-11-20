import { Module } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CustomerController } from './customer.controller';
import { JwtService } from '@nestjs/jwt';
import { CustomerRepository } from 'src/models';
import { ModelsModule } from 'src/common/modules/models_module';

@Module({
  imports: [ModelsModule],
  controllers: [CustomerController],
  providers: [CustomerService],
})
export class CustomerModule {}
