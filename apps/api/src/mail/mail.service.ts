import { Injectable } from '@nestjs/common';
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

    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <div style="background-color: #164e63; padding: 20px; text-align: center; color: white;">
          <h1 style="margin: 0; font-family: serif;">Maison d'Hotes Mirleft</h1>
          <p style="margin: 5px 0 0; opacity: 0.8;">Confirmation de votre demande de reservation</p>
        </div>
        <div style="padding: 30px; background-color: #faf5eb;">
          <p style="font-size: 16px;">Bonjour <strong>${booking.guestName}</strong>,</p>
          <p>Nous avons bien recu votre demande de reservation. Voici le recapitulatif :</p>
          <div style="background: white; padding: 20px; border-radius: 8px; border-left: 5px solid #b45309; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Reference :</strong> <span style="color: #164e63; font-weight: bold; font-size: 18px;">${booking.reference}</span></p>
            <p style="margin: 5px 0;"><strong>Chambre :</strong> ${roomName}</p>
            <p style="margin: 5px 0;"><strong>Arrivee :</strong> ${checkIn}</p>
            <p style="margin: 5px 0;"><strong>Depart :</strong> ${checkOut}</p>
            <p style="margin: 5px 0;"><strong>Voyageurs :</strong> ${booking.adults} adultes, ${booking.children} enfants</p>
          </div>
          <div style="background: #fff3cd; padding: 15px; border-radius: 8px; border: 1px solid #ffe69c; margin-bottom: 20px;">
            <p style="margin: 0; color: #856404;">
              <strong>Acompte a payer :</strong> ${booking.depositAmount} MAD<br>
              <small>(Le solde de ${booking.balanceAmount} MAD sera a regler sur place)</small>
            </p>
          </div>
          <p>Votre reservation est <strong>en attente</strong>. Elle sera confirmee definitivement des reception de l'acompte.</p>
          <p>Nous avons hate de vous accueillir a Mirleft !</p>
        </div>
        <div style="background-color: #164e63; color: white; padding: 20px; text-align: center; font-size: 12px;">
          <p>Maison d'Hotes Mirleft - Maroc<br>Ecotourisme & Authenticite</p>
        </div>
      </div>
    `;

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

  async sendContactMessage(name: string, email: string, message: string) {
    const resend = this.getResend();
    if (!resend) {
      console.log('Email contact ignore (pas de cle API)');
      return false;
    }

    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <div style="background-color: #164e63; padding: 20px; text-align: center; color: white;">
          <h1 style="margin: 0; font-family: serif;">Nouveau message depuis mirleft.com</h1>
        </div>
        <div style="padding: 30px; background-color: #faf5eb;">
          <p style="font-size: 16px;"><strong>Nom :</strong> ${name}</p>
          <p style="font-size: 16px;"><strong>Email :</strong> ${email}</p>
          <hr style="border: 1px solid #ddd; margin: 20px 0;">
          <p style="font-size: 16px;"><strong>Message :</strong></p>
          <div style="background: white; padding: 20px; border-radius: 8px; border-left: 5px solid #b45309;">
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
        </div>
        <div style="background-color: #164e63; color: white; padding: 20px; text-align: center; font-size: 12px;">
          <p>Maison d'Hotes Mirleft - Maroc<br>Ecotourisme & Authenticite</p>
        </div>
      </div>
    `;

    try {
      const { data, error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
        to: ['contact@mirleft.com'],
        replyTo: email,
        subject: 'Message de ' + name + ' via mirleft.com',
        html: html,
      });
      if (error) {
        console.error('Erreur email contact Resend:', error);
        return false;
      }
      console.log('Email contact envoye avec succes:', data?.id);
      return true;
    } catch (e) {
      console.error('Exception envoi email contact:', e);
      return false;
    }
  }
}