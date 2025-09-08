import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ValidationPipe,
  ParseIntPipe,
} from '@nestjs/common';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Controller('posts') // 이게 요청 url 이 됨
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Get()
  findAll() {
    return this.postService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    // 이 ParseIntPipe 파이프는 id 가 string으로 들어오게 되는데
    // 자동으로 number 로 들어올 수 있도록 넘겨줌

    return this.postService.findOne(id);
  }

  @Post()
  create(@Body(ValidationPipe) createPostDto: CreatePostDto) {
    // ValidationPipe
    // CreatePostDto에서 정의한 json 값들이 들어왔을 때
    // CreatePostDto에서 정의한 데코레이터들을(@IsNotEmpty(), @IsString()...)
    // nest.js가 하나하나 점검함
    // 이때 ValidationPipe를 넣어줬을 때만 점검하게됨!
    return this.postService.create(createPostDto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updatePostDto: UpdatePostDto,
  ) {
    return this.postService.update(id, updatePostDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.postService.remove(id);
  }
}
