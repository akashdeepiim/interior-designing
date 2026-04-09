import styles from './UI.module.css';

export default function LoadingSpinner({ size = 'md' }) {
  const sizeClass = { sm: styles.spinnerSm, md: styles.spinnerMd, lg: styles.spinnerLg }[size];
  return (
    <div className={styles.spinner} role="status" aria-label="Loading">
      <div className={`${styles.spinnerCircle} ${sizeClass}`} />
    </div>
  );
}
