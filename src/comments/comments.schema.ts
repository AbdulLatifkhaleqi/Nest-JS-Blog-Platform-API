import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { Post } from 'src/posts/posts.schema';
import { User } from 'src/users/users.schema';

@Schema({ timestamps: true })
export class Comment extends Document {
  @Prop({
    type: String,
    isRequired: true,
    minlength: 6,
  })
  content: string;

  @Prop({ type: { type: mongoose.Schema.Types.ObjectId, ref: Post.name } })
  post: Post;

  @Prop({ type: { type: mongoose.Schema.Types.ObjectId, ref: User.name } })
  user: User;
}

export const CommentSchema = SchemaFactory.createForClass(Comment);
