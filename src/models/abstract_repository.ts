import {
  DeleteResult,
  HydratedDocument,
  Model,
  MongooseBaseQueryOptions,
  MongooseUpdateQueryOptions,
  ProjectionType,
  QueryOptions,
  RootFilterQuery,
  UpdateQuery,
  UpdateResult,
} from 'mongoose';

export abstract class AbstractRepository<T> {
  public model: Model<T>;
  constructor(model: Model<T>) {
    this.model = model;
  }

  public async create(document: Partial<T>) {
    const doc = new this.model(document);
    return await doc.save();
  }

  public async findbyID(
    id: any,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    return await this.model.findById(id, projection, options);
  }

  public async find(
    filter: RootFilterQuery<T>,
    projection?: ProjectionType<T>,
  ): Promise<HydratedDocument<T>[]> {
    return await this.model.find(filter, projection);
  }

  public async findByIdAndDelete(
    id: any,
    options?: QueryOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    return await this.model.findByIdAndDelete(id, options);
  }

  public async getOne(
    filter: RootFilterQuery<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    return await this.model.findOne(filter, projection, options);
  }

  public async updateOne(
    filter: RootFilterQuery<T>,
    update: UpdateQuery<T>,
    options?: MongooseUpdateQueryOptions<T>,
  ): Promise<UpdateResult | null> {
    return await this.model.updateOne(filter, update, options);
  }

  public async updateMany(
    filter: RootFilterQuery<T>,
    update: UpdateQuery<T>,
    options?: MongooseUpdateQueryOptions<T>,
  ): Promise<UpdateResult | null> {
    return await this.model.updateMany(filter, update, options);
  }

  public async softDeleteOne(
    filter: RootFilterQuery<T>,
    update: UpdateQuery<T>,
    options?: MongooseUpdateQueryOptions<T>,
  ): Promise<UpdateResult | null> {
    return await this.model.updateOne(filter, update, options);
  }

  public async deleteOne(
    filter: RootFilterQuery<T>,
    options?: MongooseBaseQueryOptions<T>,
  ): Promise<DeleteResult | null> {
    return await this.model.deleteOne(filter, options);
  }

  public async deleteMany(
    filter: RootFilterQuery<T>,
    options?: MongooseBaseQueryOptions<T>,
  ): Promise<DeleteResult | null> {
    return await this.model.deleteMany(filter, options);
  }
}
