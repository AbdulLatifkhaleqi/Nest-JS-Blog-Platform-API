import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Like } from './likes.schema';
import { Model } from 'mongoose';
import { Post } from 'src/posts/posts.schema';

@Injectable()
export class LikesService {
  constructor(
    @InjectModel(Like.name)
    private readonly likeModel: Model<Like>,

    @InjectModel(Post.name)
    private readonly postModel: Model<Post>,
  ) {}

  /////////////////////////////////////////////
  ///////////////////////////////
  /////////// create like
  public async createLike(postId: string, userId: string) {
    const post = await this.postModel.findById(postId);
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    const existLike = await this.likeModel.findOne({
      user: userId,
      post: postId,
    });

    if (existLike) {
      await this.likeModel.deleteOne({ _id: existLike._id });

      return {
        liked: false,
      };
    }

    await this.likeModel.create({
      user: userId,
      post: postId,
    });

    return {
      liked: true,
    };
  }

  ///////////////////////////////////////
  ////////////////////////
  /// all llikes for post
  public async countLikes(postId: string) {
    const count = await this.likeModel.countDocuments({
      post: postId,
    });

    if (count === 0) {
      throw new NotFoundException('No found any like.');
    }

    return { totalLikes: count };
  }

  /////////////////////////////////////////////
  ////////////////////////
  //// get user like
  public async getUserLikes(userId: string) {
    return this.likeModel.find({ user: userId }).populate('post');
  }

  /////////////////////////////////////////////
  ////////////////////////
  //// get post like
  public async getPostLikes(postId: string) {
    return this.likeModel.find({ post: postId }).populate('user', 'email name');
  }
}
