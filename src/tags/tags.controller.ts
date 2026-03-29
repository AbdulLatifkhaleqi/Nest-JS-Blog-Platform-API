import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { TagsService } from './tags.service';
import { CreateTagDto } from './dtos/create.tag.dto';
import { UpdateTagDto } from './dtos/update.tag.dto';

@Controller('tags')
export class TagsController {
  constructor(private readonly tagService: TagsService) {}

  @Post('create')
  public createTag(@Body() tagData: CreateTagDto) {
    return this.tagService.createTag(tagData);
  }

  @Get('')
  public findALlTags() {
    return this.tagService.getAllTags();
  }

  @Get(':id')
  public getTag(@Param('id') id: string) {
    return this.tagService.getTag(id);
  }

  @Patch(':id')
  public updateTag(@Body() tagData: UpdateTagDto, @Param('id') id: string) {
    return this.tagService.updateTag(id, tagData);
  }

  @Delete(':id')
  public deleteTag(@Param('id') id: string) {
    return this.tagService.deleteTag(id);
  }
}
