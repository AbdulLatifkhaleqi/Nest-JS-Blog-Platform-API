import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Comment extends Document {
  @Prop({
    type: String,
    isRequired: true,
    minlength: 6,
  })
  content: string;

  @Prop({ type: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' } })
  post: Types.ObjectId;

  @Prop({ type: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } })
  author: Types.ObjectId;
}

export const CommentSchema = SchemaFactory.createForClass(Comment);
