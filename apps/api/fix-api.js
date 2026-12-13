const fs = require('fs');

// ============ 1. MAIN.TS (CORS propre) ============
const MAIN = `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const corsOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',')
    : [
        'http://localhost:3000',
        'https://mirleft-jdud-b53n5xdd6-none-9889.vercel.app',
        'https://www.mirleft.com',
        'https://mirleft.com',
      ];

  app.enableCors({
    origin: corsOrigins,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    credentials: true,
  });

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log('API running on port ' + port);
  console.log('CORS origins:', corsOrigins);
}
bootstrap();
`;

// ============ 2. MAIL.SERVICE.TS (propre, avec logs) ============
const MAIL = `import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private resend: Resend | null = null;

  private getResend(): Resend | null {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn('RESEND_API_KEY manquant - emails desactives');
      return null;
    }
    if (!this.resend) {
      this.resend = new Resend(apiKey);
    }
    return this.resend;
  }

  async sendBookingConfirmation(booking: any, roomName: string) {
    const resend = this.getResend();
    if (!resend) {
      console.log('Email ignore (pas de cle API)');
      return false;
    }

    const checkIn = new Date(booking.checkIn).toLocaleDateString('fr-FR');
    const checkOut = new Date(booking.checkOut).toLocaleDateString('fr-FR');

    const html = \`
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <div style="background-color: #164e63; padding: 20px; text-align: center; color: white;">
          <h1 style="margin: 0; font-family: serif;">Maison d'Hotes Mirleft</h1>
          <p style="margin: 5px 0 0; opacity: 0.8;">Confirmation de votre demande de reservation</p>
        </div>
        <div style="padding: 30px; background-color: #faf5eb;">
          <p style="font-size: 16px;">Bonjour <strong>\${booking.guestName}</strong>,</p>
          <p>Nous avons bien recu votre demande de reservation. Voici le recapitulatif :</p>
          <div style="background: white; padding: 20px; border-radius: 8px; border-left: 5px solid #b45309; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Reference :</strong> <span style="color: #164e63; font-weight: bold; font-size: 18px;">\${booking.reference}</span></p>
            <p style="margin: 5px 0;"><strong>Chambre :</strong> \${roomName}</p>
            <p style="margin: 5px 0;"><strong>Arrivee :</strong> \${checkIn}</p>
            <p style="margin: 5px 0;"><strong>Depart :</strong> \${checkOut}</p>
            <p style="margin: 5px 0;"><strong>Voyageurs :</strong> \${booking.adults} adultes, \${booking.children} enfants</p>
          </div>
          <div style="background: #fff3cd; padding: 15px; border-radius: 8px; border: 1px solid #ffe69c; margin-bottom: 20px;">
            <p style="margin: 0; color: #856404;">
              <strong>Acompte a payer :</strong> \${booking.depositAmount} MAD<br>
              <small>(Le solde de \${booking.balanceAmount} MAD sera a regler sur place)</small>
            </p>
          </div>
          <p>Votre reservation est <strong>en attente</strong>. Elle sera confirmee definitivement des reception de l'acompte.</p>
          <p>Nous avons hate de vous accueillir a Mirleft !</p>
        </div>
        <div style="background-color: #164e63; color: white; padding: 20px; text-align: center; font-size: 12px;">
          <p>Maison d'Hotes Mirleft - Maroc<br>Ecotourisme & Authenticite</p>
        </div>
      </div>
    \`;

    try {
      const { data, error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
        to: [booking.guestEmail],
        subject: 'Confirmation de reservation - ' + booking.reference,
        html: html,
      });
      if (error) {
        console.error('Erreur email Resend:', error);
        return false;
      }
      console.log('Email envoye avec succes:', data?.id);
      return true;
    } catch (e) {
      console.error('Exception envoi email:', e);
      return false;
    }
  }
}
`;

// ============ 3. BOOKING.SERVICE.TS (propre, sans espaces parasites) ============
const BOOKING = `import {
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
  constructor(
    private prisma: PrismaService,
    private mailService: MailService,
  ) {}

  async createBooking(dto: CreateBookingDto) {
    const checkIn = new Date(dto.checkIn);
    const checkOut = new Date(dto.checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkIn >= checkOut) {
      throw new BadRequestException('checkOut doit etre apres checkIn');
    }
    if (checkIn < today) {
      throw new BadRequestException('checkIn ne peut pas etre dans le passe');
    }
    if (!dto.items || dto.items.length === 0) {
      throw new BadRequestException('Aucune unite a reserver');
    }

    const nights = Math.round(
      (checkOut.getTime() - checkIn.getTime()) / 86400000,
    );
    const roomIds = [...new Set(dto.items.map((i) => i.roomId))].sort();

    return this.prisma.\$transaction(async (tx) => {
      for (const roomId of roomIds) {
        await tx.\$queryRaw\`SELECT id FROM "Room" WHERE id = \${roomId} FOR UPDATE\`;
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
          throw new ConflictException('Indisponible pour ces dates (deja reservee)');
        }

        const blocked = await tx.blockedDate.findMany({
          where: { roomId: item.roomId, date: { gte: checkIn, lt: checkOut } },
          select: { date: true },
        });
        if (blocked.length > 0) {
          throw new ConflictException('Indisponible (dates bloquees : maintenance/proprietaire)');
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
          estimatedArrival: dto.estimatedArrival ? new Date(dto.estimatedArrival) : null,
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
      const takenBeds = dayBookings.filter((b) => b.bedId).map((b) => b.bedId);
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
    if (!booking) throw new NotFoundException('Reservation introuvable');
    return this.prisma.booking.update({
      where: { id },
      data: {
        status: 'CANCELLED',
        cancelledAt: new Date(),
        cancellationReason: reason ?? 'Annule par le client',
      },
    });
  }

  private generateReference(): string {
    const now = new Date();
    const yy = String(now.getFullYear()).slice(2);
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return 'ML-' + yy + mm + dd + '-' + rand;
  }
}
`;

// ============ ÉCRITURE ============
const files = [
  ['src/main.ts', MAIN],
  ['src/mail/mail.service.ts', MAIL],
  ['src/bookings/booking.service.ts', BOOKING],
];

for (const [path, content] of files) {
  try {
    fs.writeFileSync(path, content);
    console.log('✅ ' + path);
  } catch (e) {
    console.log('❌ ' + path + ': ' + e.message);
  }
}

console.log('\\n🎉 3 fichiers API réécrits. Relance le build Railway.');