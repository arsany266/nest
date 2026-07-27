import {
  IsEmail,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsStrongPassword,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { GenderEnum } from 'src/enums/gender.enum';
import { RoleEnum } from 'src/enums/role.enum';

export class addUserDto {
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  name!: string;
  @IsEmail({})
  email!: string;
  @IsStrongPassword()
  password!: string;
  @Matches(/^[0-9]{10}$/)
  phone!: string;
  @IsNumber()
  @Min(18)
  @Max(100)
  @IsOptional()
  age: number;
  @IsEnum(RoleEnum)
  @IsString()
  role!: string;
  @IsEnum(GenderEnum)
  @IsString()
  gender!: string;
}
