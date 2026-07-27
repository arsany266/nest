import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { User } from './user.model';

@Schema()
export class Product {
  @Prop({ type: String, required: true })
  titleAr!: string;

  @Prop({ type: String, required: true })
  titleEn!: string;

  @Prop({ type: Number, required: true })
  price!: number;

  @Prop({ type: String, required: true })
  discAr!: string;

  @Prop({ type: String, required: true })
  discEn!: string;
  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  createdBy!: Types.ObjectId;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
