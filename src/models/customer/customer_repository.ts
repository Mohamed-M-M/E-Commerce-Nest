import { InjectModel } from '@nestjs/mongoose';
import { AbstractRepository } from '../abstract_repository';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Customer } from './customer_schema';

@Injectable()
export class CustomerRepository extends AbstractRepository<Customer> {
  constructor(@InjectModel(Customer.name) private readonly customerModel: Model<Customer>) {
    super(customerModel);
  }
}
