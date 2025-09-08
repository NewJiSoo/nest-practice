import { Module } from '@nestjs/common';
import { PostController } from './post.controller';
import { PostService } from './post.service';
import { PostRepository } from './post.repository';

@Module({
  controllers: [PostController], // api 담당 정의
  providers: [PostService, PostRepository], // 다른곳에서 사용 가능한 서비스
})
export class PostModule {}
