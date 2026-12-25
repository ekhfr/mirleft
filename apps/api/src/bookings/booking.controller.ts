import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { MailService } from '../mail/mail.service';

@Controller('bookings')
export class BookingController {
  constructor(
    private readonly bookingService: BookingService,
    private readonly mailService: MailService,
  ) {}

  @Post()
  create(@Body() dto: CreateBookingDto) {
    return this.bookingService.createBooking(dto);
  }

  @Get()
  findAll() {
    return this.bookingService.findAll();
  }

  @Get('availability')
  availability(
    @Query('roomId') roomId: string,
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    return this.bookingService.getAvailability(roomId, from, to);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookingService.findOne(id);
  }

  @Post(':id/cancel')
  cancel(@Param('id') id: string, @Body('reason') reason?: string) {
    return this.bookingService.cancel(id, reason);
  }

  @Post('contact')
  async contact(@Body() body: { name: string; email: string; message: string }) {
    const success = await this.mailService.sendContactMessage(
      body.name,
      body.email,
      body.message,
    );
    return { success };
  }
}