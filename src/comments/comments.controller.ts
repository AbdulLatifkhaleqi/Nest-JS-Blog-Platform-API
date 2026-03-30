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
import { JwtAuthGuard } from 'src/guards/jwtAuth.guard';
import { CreateCommentDto } from './dtos/create.comment.dto';
import { UpdateCommentDto } from './dtos/update.comment.dto';
import { CommentsService } from './comments.service';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentService: CommentsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() commentData: CreateCommentDto, @Req() req: any) {
    return this.commentService.createComment(commentData, req.user.id);
  }

  @Get('post/:postId')
  getPostComments(@Param('postId') postId: string) {
    return this.commentService.getPostComments(postId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  myComments(@Req() req: any) {
    return this.commentService.getUserComments(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() commentData: UpdateCommentDto,
    @Req() req: any,
  ) {
    return this.commentService.updateComment(id, commentData, req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: any) {
    return this.commentService.deleteComment(id, req.user.id);
  }
}
