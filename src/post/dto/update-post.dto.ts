import { IsOptional, IsString, IsNumber } from 'class-validator';

export class UpdatePostDto {
  @IsOptional()
  @IsString()
  title?: string; // ?를 붙여서 옵션이라는 표시

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsNumber()
  authorId?: number;
}
