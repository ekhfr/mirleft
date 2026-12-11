'use client';

import { useState } from 'react';

interface GalleryProps {
  photos: string[];
  alt: string;
}

export default function Gallery({ photos, alt }: GalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (photos.length === 0) return null;

  return (
    <div style={{ marginBottom: '32px' }}>
      {/* Image principale */}
      <div style={{
        height: '500px',
        borderRadius: '16px',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#f3f4f6',
      }}>
        <img
          src={photos[currentIndex]}
          alt={`${alt} - Photo ${currentIndex + 1}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Navigation */}
        {photos.length > 1 && (
          <>
            <button
              onClick={() => setCurrentIndex((currentIndex - 1 + photos.length) % photos.length)}
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer',
                fontSize: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ←
            </button>
            <button
              onClick={() => setCurrentIndex((currentIndex + 1) % photos.length)}
              style={{
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer',
                fontSize: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              →
            </button>
          </>
        )}

        {/* Indicateurs */}
        {photos.length > 1 && (
          <div style={{
            position: 'absolute',
            bottom: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '8px',
          }}>
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: i === currentIndex ? 'white' : 'rgba(255,255,255,0.5)',
                  cursor: 'pointer',
                  padding: 0,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {photos.length > 1 && (
        <div style={{ display: 'flex', gap: '8px', marginTop: '16px', overflowX: 'auto' }}>
          {photos.map((photo, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              style={{
                width: '80px',
                height: '60px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: i === currentIndex ? '3px solid #164e63' : '3px solid transparent',
                cursor: 'pointer',
                padding: 0,
                flexShrink: 0,
                transition: 'all 0.2s',
              }}
            >
              <img
                src={photo}
                alt={`${alt} thumbnail ${i + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
