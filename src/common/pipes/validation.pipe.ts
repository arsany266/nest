// import { safeParse } from './../../../node_modules/zod/src/v4/classic/parse';
// import {
//   PipeTransform,
//   Injectable,
//   ArgumentMetadata,
//   BadRequestException,
// } from '@nestjs/common';
// import { ZodType } from 'zod';
// import fi from 'zod/v4/locales/fi.js';

// @Injectable()
// export class CustomValidationPipe implements PipeTransform {
//   constructor(private schema: ZodType) {}
//   transform(value: any, metadata: ArgumentMetadata) {
//     const result = this.schema.safeParse(value);
//     if (!result.success) {
//       const errorMessages = result.error.issues.map((issue) => ({
//         field: issue.path.join('.'),
//         message: issue.message,
//       }));
//       throw new BadRequestException(errorMessages);
//     }

//     return value;
//   }
// }
