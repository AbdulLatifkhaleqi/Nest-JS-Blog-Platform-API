import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({
    type: String,
    isRequired: true,
    minLength: 3,
  })
  name: string;

  @Prop({
    type: String,
    isRequired: true,
    unique: true,
    lowercase: true,
  })
  email: string;

  @Prop({
    type: String,
    isRequired: true,
    minlength: 6,
  })
  password: string;

  @Prop({
    type: String,
    isRequired: false,
  })
  bio?: string;

  @Prop({
    type: String,
    isRequired: false,
  })
  avatar?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
