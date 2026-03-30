import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { LikesService } from './likes.service';
import { JwtAuthGuard } from 'src/guards/jwtAuth.guard';
import { CreateLikeDto } from './dtos/create.like.dto';

@Controller('likes')
export class LikesController {
  constructor(private readonly likeService: LikesService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  toggleLike(@Body() likeData: CreateLikeDto, @Req() req: any) {
    return this.likeService.createLike(likeData.post, req.user.id);
  }

  @Get('post/:postId/count')
  count(@Param('postId') postId: string) {
    return this.likeService.countLikes(postId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  myLikes(@Req() req: any) {
    return this.likeService.getUserLikes(req.user.id);
  }

  @Get('post/:postId')
  getPostLikes(@Param('postId') postId: string) {
    return this.likeService.getPostLikes(postId);
  }
}
