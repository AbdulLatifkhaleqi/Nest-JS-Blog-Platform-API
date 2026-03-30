import { IsNotEmpty, IsMongoId } from 'class-validator';

export class CreateLikeDto {
  @IsNotEmpty()
  @IsMongoId()
  post: string;
}
