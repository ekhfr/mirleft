import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private resend: Resend | null = null;

  private getResend(): Resend | null {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn('⚠️ RESEND_API_KEY manquant - emails désactivés');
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
      console.log('📧 Email ignoré (pas de clé API)');
      return false;
    }

    const checkIn = new Date(booking.checkIn).toLocaleDateString('fr-FR');
    const checkOut = new Date(booking.checkOut).toLocaleDateString('fr-FR');

    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <div style="background-color: #164e63; padding: 20px; text-align: center; color: white;">
          <h1 style="margin: 0; font-family: serif;">Maison d'Hôtes Mirleft</h1>
          <p style="margin: 5px 0 0; opacity: 0.8;">Confirmation de votre demande de réservation</p>
        </div>
        
        <div style="padding: 30px; background-color: #faf5eb;">
          <p style="font-size: 16px;">Bonjour <strong>${booking.guestName}</strong>,</p>
          <p>Nous avons bien reçu votre demande de réservation. Voici le récapitulatif :</p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; border-left: 5px solid #b45309; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Référence :</strong> <span style="color: #164e63; font-weight: bold; font-size: 18px;">${booking.reference}</span></p>
            <p style="margin: 5px 0;"><strong>Chambre :</strong> ${roomName}</p>
            <p style="margin: 5px 0;"><strong>Arrivée :</strong> ${checkIn}</p>
            <p style="margin: 5px 0;"><strong>Départ :</strong> ${checkOut}</p>
            <p style="margin: 5px 0;"><strong>Voyageurs :</strong> ${booking.adults} adultes, ${booking.children} enfants</p>
          </div>

          <div style="background: #fff3cd; padding: 15px; border-radius: 8px; border: 1px solid #ffe69c; margin-bottom: 20px;">
            <p style="margin: 0; color: #856404;">
              <strong>💳 Acompte à payer :</strong> ${booking.depositAmount} MAD<br>
              <small>(Le solde de ${booking.balanceAmount} MAD sera à régler sur place)</small>
            </p>
          </div>

          <p>Votre réservation est <strong>en attente</strong>. Elle sera confirmée définitivement dès réception de l'acompte.</p>
          <p>Nous avons hâte de vous accueillir à Mirleft ! 🌊</p>
        </div>

        <div style="background-color: #164e63; color: white; padding: 20px; text-align: center; font-size: 12px;">
          <p>Maison d'Hôtes Mirleft - Maroc<br>Écotourisme & Authenticité</p>
        </div>
      </div>
    `;

    try {
      const { data, error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
        to: [booking.guestEmail],
        subject: `Confirmation de réservation - ${booking.reference}`,
        html: html,
      });

      if (error) {
        console.error('❌ Erreur email Resend:', error);
        return false;
      }
      console.log('✅ Email envoyé avec succès:', data?.id);
      return true;
    } catch (e) {
      console.error('❌ Exception envoi email:', e);
      return false;
    }
  }
}