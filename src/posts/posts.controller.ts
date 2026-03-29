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

    return;
  }

  @Get()
  public getAllPosts() {
    return;
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  public updatePost(
    @Body() postData: UpdatePostDto,
    @Req() req: any,
    @Param('id') id: any,
  ) {
    const userId = req.user.id;
    const postId = id.toString();
    return;
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  public deletePost(@Req() req: any, @Param('id') id: any) {
    const userId = req.user.id;
    const postId = id.toString();
    return;
  }
}
