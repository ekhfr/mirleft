'use client';

import { useState } from 'react';
import Calendar from './Calendar';
import BookingSelector from './BookingSelector';
import Gallery from '../../../../components/Gallery';
import { roomPhotos } from '../../../../data/photos';

interface Props {
  room: any;
  availability: any[];
  locale: string;
}

export default function RoomDetailClient({ room, availability, locale }: Props) {
  const [selectedFrom, setSelectedFrom] = useState<string | null>(null);
  const [selectedTo, setSelectedTo] = useState<string | null>(null);

  const photos = roomPhotos[room.slug] || [];
  const name = room.name?.[locale] || room.name?.fr || room.slug;
  const description = room.description?.[locale] || room.description?.fr || '';

  return (
    <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '32px 16px' }}>
      <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '16px', color: '#164e63' }}>{name}</h1>

      {/* Galerie photos */}
      <Gallery photos={photos} alt={name} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        <div>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '24px', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '12px', color: '#164e63' }}>Description</h2>
            <p style={{ color: '#374151', lineHeight: 1.6 }}>{description}</p>
            <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '14px' }}>
              <div>👥 Capacité : {room.maxCapacity} pers.</div>
              <div>💰 À partir de {Number(room.basePrice)} MAD/nuit</div>
              {room.ecoFeatures && (
                <div style={{ gridColumn: 'span 2' }}>
                  🌱 Éco : {(room.ecoFeatures as string[]).join(', ')}
                </div>
              )}
            </div>
          </div>

          <Calendar
            roomId={room.id}
            availability={availability}
            onSelectRange={(from, to) => {
              setSelectedFrom(from);
              setSelectedTo(to);
            }}
            selectedFrom={selectedFrom}
            selectedTo={selectedTo}
          />
        </div>

        <div>
          <BookingSelector
            room={room}
            selectedFrom={selectedFrom}
            selectedTo={selectedTo}
            availability={availability}
            locale={locale}
          />
        </div>
      </div>
    </div>
  );
}