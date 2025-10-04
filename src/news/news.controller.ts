import { Body, Controller, Get, Post } from '@nestjs/common';
import { NewsService } from './news.service';
import { InjectModel } from '@nestjs/mongoose';
import { News, NewsDocument } from './schema/news.schema';
import { Model } from 'mongoose';

@Controller('news')
export class NewsController {
  constructor(
    private readonly newsService: NewsService,
    @InjectModel(News.name) private readonly newsSchema: Model<NewsDocument>,
  ) {}

  @Post('')
  async createNews(@Body() data: any) {
    const news = new this.newsSchema(data);
    return await news.save();
  }
}
