import {
  Body,
  Controller,
  Delete,
  Get,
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

    return;
  }

  @Get()
  public getAllPosts() {
    return;
  }

  @Patch()
  public updatePost(@Body() postData: UpdatePostDto) {
    return;
  }

  @Delete()
  public deletePost() {
    return;
  }
}
