'use client';
import styles from './UI.module.css';

export default function Card({ children, hover = false, className = '', onClick, ...props }) {
  const classes = [styles.card, hover && styles.cardHover, className].filter(Boolean).join(' ');
  return (
    <div className={classes} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} {...props}>
      {children}
    </div>
  );
}
