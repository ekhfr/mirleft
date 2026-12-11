import {
  Injectable,
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { CreateBookingDto } from './dto/create-booking.dto';
import { MailService } from '../mail/mail.service';

@Injectable()
export class BookingService {
  constructor(private prisma: PrismaService, private mailService: MailService) {}

  async createBooking(dto: CreateBookingDto) {
    const checkIn = new Date(dto.checkIn);
    const checkOut = new Date(dto.checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkIn >= checkOut) {
      throw new BadRequestException('checkOut doit être après checkIn');
    }
    if (checkIn < today) {
      throw new BadRequestException('checkIn ne peut pas être dans le passé');
    }
    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('Aucune unité à réserver');
    }

    const nights = Math.round(
      (checkOut.getTime() - checkIn.getTime()) / 86400000,
    );

    const roomIds = [...new Set(dto.items.map((i) => i.roomId))].sort();

    return this.prisma.$transaction(async (tx) => {
      for (const roomId of roomIds) {
        await tx.$queryRaw`SELECT id FROM "Room" WHERE id = ${roomId} FOR UPDATE`;
      }

      const itemsData: any[] = [];
      let subtotal = 0;

      for (const item of dto.items) {
        const qty = item.quantity ?? 1;
        const bedId = item.bedId ?? null;

        const conflictWhere: Prisma.BookingItemWhereInput = {
          roomId: item.roomId,
          booking: {
            status: { in: ['PENDING', 'CONFIRMED'] },
            checkIn: { lt: checkOut },
            checkOut: { gt: checkIn },
          },
        };
        if (bedId) {
          conflictWhere.OR = [{ bedId }, { bedId: null }];
        }
        const conflicts = await tx.bookingItem.count({ where: conflictWhere });
        if (conflicts > 0) {
          throw new ConflictException(
            `Indisponible pour ces dates (déjà réservée)`,
          );
        }

        const blocked = await tx.blockedDate.findMany({
          where: { roomId: item.roomId, date: { gte: checkIn, lt: checkOut } },
          select: { date: true },
        });
        if (blocked.length > 0) {
          throw new ConflictException(
            `Indisponible (dates bloquées : maintenance/propriétaire)`,
          );
        }

        const room = await tx.room.findUnique({
          where: { id: item.roomId },
          include: {
            seasonalRates: {
              where: { startDate: { lt: checkOut }, endDate: { gte: checkIn } },
            },
          },
        });
        if (!room) throw new NotFoundException('Room introuvable');

        const rateByDay = new Map<string, number>();
        for (const r of room.seasonalRates) {
          const start = new Date(r.startDate);
          const end = new Date(r.endDate);
          for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
            const key = d.toISOString().slice(0, 10);
            if (key >= checkIn.toISOString().slice(0, 10) &&
                key < checkOut.toISOString().slice(0, 10)) {
              rateByDay.set(key, Number(r.price));
            }
          }
        }
        let lineSum = 0;
        for (let d = new Date(checkIn); d < checkOut; d.setDate(d.getDate() + 1)) {
          const key = d.toISOString().slice(0, 10);
          lineSum += rateByDay.get(key) ?? Number(room.basePrice);
        }
        const lineTotal = lineSum * qty;
        subtotal += lineTotal;

        itemsData.push({
          roomId: item.roomId,
          bedId,
          quantity: qty,
          unitPrice: lineSum,
          nights,
          lineTotal,
        });
      }

      const depositPercent = 30;
      const depositAmount = Math.round(subtotal * (depositPercent / 100));
      const balanceAmount = subtotal - depositAmount;

      const guest = await tx.guest.upsert({
        where: { email: dto.guestEmail },
        update: { totalBookings: { increment: 1 } },
        create: {
          email: dto.guestEmail,
          firstName: dto.guestName,
          lastName: '',
          phone: dto.guestPhone,
          nationality: dto.guestNationality ?? null,
          totalBookings: 1,
        },
      });

      const booking = await tx.booking.create({
        data: {
          reference: this.generateReference(),
          status: 'PENDING',
          checkIn,
          checkOut,
          nights,
          guestName: dto.guestName,
          guestEmail: dto.guestEmail,
          guestPhone: dto.guestPhone,
          guestNationality: dto.guestNationality ?? null,
          adults: dto.adults ?? 1,
          children: dto.children ?? 0,
          estimatedArrival: dto.estimatedArrival
            ? new Date(dto.estimatedArrival)
            : null,
          specialRequests: dto.specialRequests ?? null,
          subtotal,
          depositAmount,
          balanceAmount,
          depositPercent,
          expiresAt: new Date(Date.now() + 24 * 3600 * 1000),
          guestId: guest.id,
          items: { create: itemsData },
        },
        include: { items: { include: { room: true, bed: true } } },
      });
	  
 // Envoi de l'email (on ne bloque pas la réponse si l'email échoue)
    const roomName = (booking.items?.[0]?.room?.name as any)?.fr || 'Chambre';
this.mailService.sendBookingConfirmation(booking, roomName).catch(err => {
      console.error('Erreur envoi email confirmation:', err);
    });
	
      return booking;
    });
  }

  async getAvailability(roomId: string, from: string, to: string) {
    const checkIn = new Date(from);
    const checkOut = new Date(to);

    const room = await this.prisma.room.findUnique({
      where: { id: roomId },
      include: { beds: true },
    });
    if (!room) throw new NotFoundException('Room introuvable');

    const [bookings, blocked] = await Promise.all([
      this.prisma.bookingItem.findMany({
        where: {
          roomId,
          booking: {
            status: { in: ['PENDING', 'CONFIRMED'] },
            checkIn: { lt: checkOut },
            checkOut: { gt: checkIn },
          },
        },
        include: { bed: true, booking: true },
      }),
      this.prisma.blockedDate.findMany({
        where: { roomId, date: { gte: checkIn, lt: checkOut } },
      }),
    ]);

    const blockedSet = new Set(blocked.map((b) => b.date.toISOString().slice(0, 10)));
    const days: any[] = [];
    for (let d = new Date(checkIn); d < checkOut; d.setDate(d.getDate() + 1)) {
      const key = d.toISOString().slice(0, 10);
      const dayBookings = bookings.filter((b) => {
        const bi = new Date(b.booking.checkIn);
        const bo = new Date(b.booking.checkOut);
        return bi <= d && bo > d;
      });
      const isBlocked = blockedSet.has(key);
      const takenBeds = dayBookings
        .filter((b) => b.bedId)
        .map((b) => b.bedId);
      const wholeRoomTaken = dayBookings.some((b) => !b.bedId);

      days.push({
        date: key,
        status: isBlocked
          ? 'blocked'
          : wholeRoomTaken
          ? 'occupied'
          : 'free',
        freeBeds: room.type === 'DORTOIR'
          ? room.beds.filter((bed) => !takenBeds.includes(bed.id)).length
          : null,
      });
    }
    return { roomId, slug: room.slug, type: room.type, days };
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: { items: { include: { room: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string) {
    return this.prisma.booking.findUnique({
      where: { id },
      include: {
        items: { include: { room: true, bed: true } },
        payments: true,
        guest: true,
      },
    });
  }

  async cancel(id: string, reason?: string) {
    const booking = await this.findOne(id);
    if (!booking) throw new NotFoundException('Réservation introuvable');
    return this.prisma.booking.update({
      where: { id },
      data: {
        status: 'CANCELLED',
        cancelledAt: new Date(),
        cancellationReason: reason ?? 'Annulé par le client',
      },
    });
  }

  private generateReference(): string {
    const now = new Date();
    const yy = String(now.getFullYear()).slice(2);
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `ML-${yy}${mm}${dd}-${rand}`;
  }
}