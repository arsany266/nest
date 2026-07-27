import {
  IsNumber,
  IsOptional,
  IsString,
  IsStrongPassword,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsOptional()
  titleAr!: string;
  @IsString()
  titleEn!: string;

  @IsNumber({}, { message: 'price must be a number' })
  price!: number;

  @IsOptional()
  descriptionAr!: string;
  descriptionEn!: string;

  @IsStrongPassword()
  password!: string;
}
