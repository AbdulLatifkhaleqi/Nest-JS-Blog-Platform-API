import { Module } from '@nestjs/common';
import { LikesService } from './likes.service';
import { LikesController } from './likes.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Like, LikeSchema } from './likes.schema';
import { Post, PostSchema } from 'src/posts/posts.schema';
import { JwtModule } from '@nestjs/jwt';
import jwtConfig from 'src/config/jwt.config';
import { ConfigModule } from '@nestjs/config';

@Module({
  providers: [LikesService],
  controllers: [LikesController],
  imports: [
    ConfigModule.forFeature(jwtConfig),
    JwtModule.registerAsync(jwtConfig.asProvider()),
    MongooseModule.forFeature([
      {
        name: Like.name,
        schema: LikeSchema,
      },
      {
        name: Post.name,
        schema: PostSchema,
      },
    ]),
  ],
})
export class LikesModule {}
