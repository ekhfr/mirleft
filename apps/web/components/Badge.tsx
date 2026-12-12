interface BadgeProps {
  children: React.ReactNode;
  variant?: 'eco' | 'price' | 'status';
}

export default function Badge({ children, variant = 'eco' }: BadgeProps) {
  const styles: Record<string, React.CSSProperties> = {
    eco: { backgroundColor: '#a8c686', color: '#5d4e37' },
    price: { backgroundColor: '#d4a574', color: '#9a3412' },
    status: { backgroundColor: '#4a90e2', color: 'white' },
  };

  return (
    <span className="badge" style={styles[variant]}>
      {children}
    </span>
  );
}
