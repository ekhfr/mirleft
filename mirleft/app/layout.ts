import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mirleft - La perle du sud marocain',
  description: 'Découvrez Mirleft, ses plages, son festival du cinéma et ses paysages spectaculaires.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}