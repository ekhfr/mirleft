  variant?: 'eco' | 'price' | 'status';
}

export default function Badge({ children, variant = 'eco' }: BadgeProps) {
  const styles = {
    eco: { backgroundColor: '#a8c686', color: '#5d4e37' },
    status: { backgroundColor: '#4a90e2', color: 'white' },

  return (
    <span className="badge" style={styles[variant]}>
    </span>
  );
}
