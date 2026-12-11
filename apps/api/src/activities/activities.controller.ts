import { Controller, Get, Param } from '@nestjs/common';
import { ActivitiesService } from './activities.service';

@Controller('activities')
export class ActivitiesController {
  constructor(private readonly activities: ActivitiesService) {}

  @Get()
  findAll() {
    return this.activities.findAll();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.activities.findOne(slug);
  }
}
