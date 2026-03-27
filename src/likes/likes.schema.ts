import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { Post } from 'src/posts/posts.schema';
import { User } from 'src/users/users.schema';

@Schema()
export class Like extends Document {
  @Prop({ type: { type: mongoose.Schema.Types.ObjectId, ref: User.name } })
  user: User;

  @Prop({ type: { type: mongoose.Schema.Types.ObjectId, ref: Post.name } })
  post: Post;

  @Prop({
    type: Date,
    default: Date.now,
  })
  createdAt: Date;
}

export const LikeSchema = SchemaFactory.createForClass(Like);
