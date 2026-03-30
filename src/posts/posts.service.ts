import {
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';

import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

import { CreatePostDto } from './dtos/create.post.dto';
import { UpdatePostDto } from './dtos/update.post.dto';
import { Post } from './posts.schema';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post.name)
    private readonly postModel: Model<Post>,
  ) {}

  //////////////////////////////////////////////////////
  //////////////////////////////////////
  /////////// create post.
  public async createPost(createPostDto: CreatePostDto, authorId: string) {
    try {
      const post = new this.postModel({ ...createPostDto, author: authorId });
      await post.save();

      return {
        status: 'success',
        data: post,
        message: 'Post created successfully.',
      };
    } catch (err) {
      throw new RequestTimeoutException();
    }
  }

  //////////////////////////////////////////////////////
  //////////////////////////////////////
  /////////// create post.
  public async findAllPost() {
    const posts = await this.postModel
      .find()
      .populate('author', 'name email')
      .exec();

    if (posts.length === 0) {
      throw new NotFoundException('Posts not found.');
    }

    return {
      status: 'success',
      data: posts,
      message: 'Posts found successfully.',
    };
  }

  /////////////////////////////////////////////////////
  //////////////////////////////////////
  /////////// get post.
  public async findOnePost(id: string) {
    const post = await this.postModel
      .findById(id)
      .populate('author', 'name email')
      .exec();

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return {
      status: 'success',
      data: post,
      message: 'Post found successfully.',
    };
  }

  /////////////////////////////////////////////////////
  //////////////////////////////////////
  /////////// update post.
  async updatePost(id: string, postData: UpdatePostDto) {
    const updatedPost = await this.postModel.findByIdAndUpdate(
      id,
      {
        $set: postData,
      },
      {
        new: true,
      },
    );

    if (!updatedPost) {
      throw new NotFoundException('Post not found');
    }

    return {
      status: 'success',
      data: updatedPost,
      message: 'Posts updated successfully.',
    };
  }

  /////////////////////////////////////////////////////
  //////////////////////////////////////
  /////////// delete post.
  public async deletePost(id: string) {
    const deletedPost = await this.postModel.findByIdAndDelete(id);

    if (!deletedPost) {
      throw new NotFoundException('Post not found');
    }

    return {
      status: 'success',
      message: 'Post deleted successfully.',
    };
  }
}
