import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { Tag } from 'src/tags/tags.schema';
import { User } from 'src/users/users.schema';

@Schema({ timestamps: true })
export class Post extends Document {
  @Prop({
    type: String,
    isRequired: true,
    minlength: 3,
  })
  title: string;

  @Prop({
    type: String,
    isRequired: true,
    minlength: 8,
  })
  content: string;

  @Prop({
    type: Boolean,
    default: true,
  })
  isPublished: boolean;

  @Prop({ type: { type: mongoose.Schema.Types.ObjectId, ref: User.name } })
  author: User;

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: Tag.name }],
  })
  tags?: Tag;
}

export const PostSchema = SchemaFactory.createForClass(Post);
