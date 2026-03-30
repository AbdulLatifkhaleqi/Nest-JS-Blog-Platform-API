import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Comment } from './comments.schema';
import { Model } from 'mongoose';
import { Post } from 'src/posts/posts.schema';
import { CreateCommentDto } from './dtos/create.comment.dto';
import { UpdateCommentDto } from './dtos/update.comment.dto';

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comment.name)
    private readonly commentModel: Model<Comment>,

    @InjectModel(Post.name)
    private readonly postModel: Model<Post>,
  ) {}

  ////////////////////////////////////////////////////
  //////////////////////////////////
  //////////// create comment.
  public async createComment(commentData: CreateCommentDto, userId: string) {
    const post = await this.postModel.findById(commentData.post);
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    const comment = await this.commentModel.create({
      content: commentData.content,
      post: commentData.post,
      author: userId,
    });

    return {
      status: 'success',
      data: comment,
      message: 'Comment created successfully.',
    };
  }

  ////////////////////////////////////////////////////
  //////////////////////////////////
  //////////// get post comments.
  public async getPostComments(postId: string) {
    return this.commentModel
      .find({ post: postId })
      .populate('author', 'email name')
      .sort({ createdAt: -1 });
  }

  ////////////////////////////////////////////////////
  //////////////////////////////////
  //////////// get user comments
  public async getUserComments(userId: string) {
    return this.commentModel.find({ author: userId }).populate('post');
  }

  ///////////////////////////////////////////////////
  //////////////////////////////////
  //////////// update comments
  public async updateComment(
    commentId: string,
    commentData: UpdateCommentDto,
    userId: string,
  ) {
    const comment = await this.commentModel.findById(commentId);
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    if (comment.author.toString() !== userId) {
      throw new ForbiddenException('You cannot edit this comment');
    }

    comment.content = commentData.content ?? comment.content;

    return {
      status: 'success',
      data: comment.save(),
      message: 'Commetn updated successfully.',
    };
  }

  ///////////////////////////////////////////////////
  //////////////////////////////////
  //////////// delete comments
  public async deleteComment(commentId: string, userId: string) {
    const comment = await this.commentModel.findById(commentId);
    if (!comment) throw new NotFoundException('Comment not found');

    if (comment.author.toString() !== userId) {
      throw new ForbiddenException('You cannot delete this comment');
    }

    await this.commentModel.deleteOne({ _id: commentId });

    return {
      status: 'success',
      message: 'Comment deleted successfully.',
    };
  }
}
