import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dtos/create.post.dto';
import { UpdatePostDto } from './dtos/update.post.dto';
import { JwtAuthGuard } from 'src/guards/jwtAuth.guard';

@Controller('posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  public createPost(@Body() postData: CreatePostDto, @Req() req: any) {
    const userId = req.user.id;

    return this.postService.createPost(postData, userId);
  }

  @Get()
  public getAllPosts() {
    return this.postService.findAllPost();
  }

  @Get(':id')
  public getOnePost(@Param('id') id: string) {
    return this.postService.findOnePost(id);
  }

  @Patch(':id')
  public updatePost(@Body() postData: UpdatePostDto, @Param('id') id: any) {
    const postId = id.toString();
    return this.postService.updatePost(postId, postData);
  }

  @Delete(':id')
  public deletePost(@Param('id') id: any) {
    const postId = id.toString();
    return this.postService.deletePost(postId);
  }
}
