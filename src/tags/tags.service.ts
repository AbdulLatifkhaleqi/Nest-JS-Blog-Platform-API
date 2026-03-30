import {
  BadRequestException,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Tag } from './tags.schema';
import { Model } from 'mongoose';
import { CreateTagDto } from './dtos/create.tag.dto';
import { UpdateTagDto } from './dtos/update.tag.dto';

@Injectable()
export class TagsService {
  constructor(
    @InjectModel(Tag.name)
    private readonly tagModel: Model<Tag>,
  ) {}

  /////////////////////////////////////////////////////
  ////////////////////////////////////
  ////////////// create tag.
  public async createTag(tagData: CreateTagDto) {
    try {
      const existTag = await this.tagModel.findOne({ name: tagData.name });

      if (existTag) {
        throw new BadRequestException('Tag already exist.');
      }

      const tag = new this.tagModel(tagData);
      await tag.save();

      return {
        status: 'success',
        data: tag,
        message: 'Tags creaded successfully.',
      };
    } catch (err) {
      throw new RequestTimeoutException();
    }
  }

  /////////////////////////////////////////////////////
  ////////////////////////////////////
  ////////////// get all tags
  public async getAllTags() {
    const tags = await this.tagModel.find();

    if (tags.length === 0) {
      throw new NotFoundException('Tags not found.');
    }

    return {
      status: 'success',
      data: tags,
      message: 'Tags find successfully.',
    };
  }

  /////////////////////////////////////////////////////
  ////////////////////////////////////
  ////////////// get tag.
  public async getTag(id: string) {
    const tag = await this.tagModel.findById(id);
    if (!tag) {
      throw new NotFoundException('Tag not found.');
    }

    return {
      status: 'success',
      data: tag,
      message: 'Tag find successfully.',
    };
  }

  /////////////////////////////////////////////////////
  ////////////////////////////////////
  ////////////// update tag.
  public async updateTag(id: string, tagData: UpdateTagDto) {
    const updatedTag = await this.tagModel.findByIdAndUpdate(
      id,
      { $set: tagData },
      {
        new: true,
      },
    );

    if (!updatedTag) {
      throw new NotFoundException('Tag not found.');
    }

    return {
      status: 'success',
      data: updatedTag,
      message: 'Tag updated successfully.',
    };
  }

  /////////////////////////////////////////////////////
  ////////////////////////////////////
  ////////////// delete tag.
  public async deleteTag(id: string) {
    const deletedTag = await this.tagModel.findByIdAndDelete(id);

    if (!deletedTag) {
      throw new NotFoundException('Tag not found.');
    }

    return {
      status: 'success',
      message: 'Tag deleted successfully.',
    };
  }
}
