import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class User {
  @Prop({ type: String, required: true })
  name!: string;
  @Prop({ type: String, required: true })
  email!: string;
  @Prop({ type: String, required: true })
  password!: string;
  @Prop({ type: String, required: true })
  phone!: string;
  @Prop({ type: Number, required: true })
  age!: number;
  @Prop({ type: String, required: true })
  role!: string;
  @Prop({ type: String, required: true })
  gender!: string;
}
export const userSchema = SchemaFactory.createForClass(User);
