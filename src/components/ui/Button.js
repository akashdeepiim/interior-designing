'use client';
import styles from './UI.module.css';

export default function Button({ children, variant = 'primary', size = 'md', icon, disabled, onClick, type = 'button', className = '', ...props }) {
  const classes = [
    styles.btn,
    styles[variant],
    size !== 'md' && styles[size],
    className,
  ].filter(Boolean).join(' ');

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick} {...props}>
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </button>
  );
}
