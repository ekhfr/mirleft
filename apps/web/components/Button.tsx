  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit';

export default function Button({ children, onClick, variant = 'primary', disabled = false, type = 'button' }: ButtonProps) {
    <button
      onClick={onClick}
      disabled={disabled}
      className={variant === 'primary' ? 'btn-primary' : 'btn-secondary'}
    >
    </button>
  );
}
