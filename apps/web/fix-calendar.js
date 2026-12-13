const fs = require('fs');
const content = `'use client';
import { useState, useMemo } from 'react';

interface DayStatus {
  date: string;
  status: 'free' | 'occupied' | 'blocked';
}

interface CalendarProps {
  roomId: string;
  availability: DayStatus[];
  onSelectRange: (from: string | null, to: string | null) => void;
  selectedFrom: string | null;
  selectedTo: string | null;
  locale?: string;
}

const DAY_LABELS: Record<string, string[]> = {
  fr: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  es: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
  de: ['M', 'D', 'M', 'D', 'F', 'S', 'S'],
};

const LEGEND: Record<string, { free: string; occupied: string; blocked: string }> = {
  fr: { free: 'Libre', occupied: 'Occupe', blocked: 'Bloque' },
  en: { free: 'Free', occupied: 'Occupied', blocked: 'Blocked' },
  es: { free: 'Libre', occupied: 'Ocupado', blocked: 'Bloqueado' },
  de: { free: 'Frei', occupied: 'Belegt', blocked: 'Gesperrt' },
};

function formatDateKey(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return \`\${year}-\${month}-\${day}\`;
}

export default function Calendar({
  availability,
  onSelectRange,
  selectedFrom,
  selectedTo,
  locale = 'fr',
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const daysInMonth = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days: { date: Date; key: string }[] = [];
    for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
      days.push({ date: new Date(d), key: formatDateKey(d) });
    }
    return days;
  }, [currentMonth]);

  const statusMap = useMemo(() => {
    const map = new Map<string, DayStatus>();
    availability.forEach((d) => map.set(d.date, d));
    return map;
  }, [availability]);

  const firstDayOfWeek = (() => {
    const d = currentMonth.getDay();
    return d === 0 ? 6 : d - 1;
  })();

  const handleDayClick = (key: string) => {
    const status = statusMap.get(key)?.status;
    if (status !== 'free') return;
    if (!selectedFrom || (selectedFrom && selectedTo)) {
      onSelectRange(key, null);
    } else {
      if (key <= selectedFrom) {
        onSelectRange(key, null);
      } else {
        onSelectRange(selectedFrom, key);
      }
    }
  };

  const isInRange = (key: string) => {
    if (!selectedFrom || !selectedTo) return false;
    return key > selectedFrom && key < selectedTo;
  };

  const isSelected = (key: string) => key === selectedFrom || key === selectedTo;

  const getDayStyle = (key: string, status: string) => {
    if (isSelected(key)) return { backgroundColor: '#16a34a', color: 'white', border: 'none', fontWeight: 700 };
    if (isInRange(key)) return { backgroundColor: '#bbf7d0', color: '#14532d', border: 'none' };
    if (status === 'blocked') return { backgroundColor: '#d1d5db', color: '#6b7280', cursor: 'not-allowed' };
    if (status === 'occupied') return { backgroundColor: '#fecaca', color: '#b91c1c', cursor: 'not-allowed' };
    return { backgroundColor: 'white', border: '1px solid #e5e7eb', cursor: 'pointer' };
  };

  const localeCode = locale === 'fr' ? 'fr-FR' : locale === 'en' ? 'en-US' : locale === 'es' ? 'es-ES' : 'de-DE';
  const monthLabel = currentMonth.toLocaleDateString(localeCode, { month: 'long', year: 'numeric' });
  const dayLabels = DAY_LABELS[locale] || DAY_LABELS.fr;
  const legend = LEGEND[locale] || LEGEND.fr;

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <button type="button" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} style={{ padding: '4px 12px', backgroundColor: '#e5e7eb', borderRadius: '4px', border: 'none', cursor: 'pointer' }}>←</button>
        <h3 style={{ fontSize: '18px', fontWeight: 600, textTransform: 'capitalize', margin: 0 }}>{monthLabel}</h3>
        <button type="button" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} style={{ padding: '4px 12px', backgroundColor: '#e5e7eb', borderRadius: '4px', border: 'none', cursor: 'pointer' }}>→</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
        {dayLabels.map((d, i) => (
          <div key={i} style={{ textAlign: 'center', fontSize: '12px', fontWeight: 600, color: '#6b7280', padding: '4px 0' }}>{d}</div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (<div key={\`empty-\${i}\`} style={{ height: '40px' }} />))}
        {daysInMonth.map(({ date, key }) => {
          const status = statusMap.get(key)?.status || 'free';
          return (
            <button key={key} type="button" onClick={() => handleDayClick(key)} disabled={status !== 'free'} style={{ height: '40px', borderRadius: '4px', fontSize: '14px', fontWeight: 500, ...getDayStyle(key, status) }}>
              {date.getDate()}
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '16px', marginTop: '16px', fontSize: '12px' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#bbf7d0', borderRadius: '2px' }}></div>{legend.free}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#fecaca', borderRadius: '2px' }}></div>{legend.occupied}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: '12px', height: '12px', backgroundColor: '#d1d5db', borderRadius: '2px' }}></div>{legend.blocked}</span>
      </div>
    </div>
  );
}
`;
fs.writeFileSync('app/[locale]/rooms/[slug]/Calendar.tsx', content);
console.log('✅ Calendar.tsx réécrit avec locale (' + content.length + ' chars)');