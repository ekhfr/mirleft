import { Module } from '@nestjs/common';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { BookingExpirationService } from './booking-expiration.service';
import { PrismaModule } from '../prisma/prisma.module';
import { MailModule } from '../mail/mail.module'; // <--- AJOUTER CECI

@Module({
  imports: [PrismaModule, MailModule], // <--- AJOUTER MailModule ICI
  controllers: [BookingController],
  providers: [BookingService, BookingExpirationService],
})
export class BookingModule {}