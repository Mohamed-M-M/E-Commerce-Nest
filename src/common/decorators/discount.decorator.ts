import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

type DiscountType = 'percentage' | 'fixed_amount';

interface DiscountObject {
  discountType: DiscountType;
  discountValue: number | null;
}
export function IsValidDiscount(
  property: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isValidDiscount',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          const obj = args.object as DiscountObject;
          const discountType = obj.discountType;

          if (discountType === 'percentage') {
            return typeof value === 'number' && value >= 0 && value <= 100;
          }

          if (discountType === 'fixed_amount') {
            return typeof value === 'number' && value >= 0;
          }
          return true;
        },
        defaultMessage(args: ValidationArguments) {
          const obj = args.object as any;
          const { discountType } = obj;

          if (discountType === 'percentage') {
            return 'Discount amount cannot exceed 100 when type is percentage';
          }

          if (discountType === 'fixed_amount') {
            return 'Discount amount must be a valid positive number';
          }
          return 'Invalid discount amount';
        },
      },
    });
  };
}
