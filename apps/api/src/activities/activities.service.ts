import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivitiesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.activity.findMany({ where: { isActive: true } });
  }

  findOne(slug: string) {
    return this.prisma.activity.findUnique({ where: { slug } });
  }
}
