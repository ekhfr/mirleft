import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingExpirationService {
  private readonly logger = new Logger(BookingExpirationService.name);
  constructor(private prisma: PrismaService) {}

  @Cron(CronExpression.EVERY_HOUR)
  async expirePending() {
    const result = await this.prisma.booking.updateMany({
      where: { status: 'PENDING', expiresAt: { lt: new Date() } },
      data: {
        status: 'EXPIRED',
        cancelledAt: new Date(),
        cancellationReason: 'Non payée dans le délai de 24h',
      },
    });
    if (result.count > 0) {
      this.logger.log(`${result.count} réservation(s) expirée(s)`);
    }
  }
}
