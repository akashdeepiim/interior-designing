'use client';
import { useState, useRef, useEffect } from 'react';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import styles from './Auth.module.css';

export default function UserMenu({ user }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={styles.userMenu} ref={ref}>
      <button className={styles.userBtn} onClick={() => setOpen(!open)} id="user-menu-button">
        {user.image ? (
          <img src={user.image} alt={user.name} className={styles.userAvatar} referrerPolicy="no-referrer" />
        ) : (
          <div className={styles.userAvatar} style={{ background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.875rem' }}>
            {user.name?.[0] || '?'}
          </div>
        )}
        <span className={styles.userName}>{user.name}</span>
        <span className={styles.userPlan}>{user.plan || 'FREE'}</span>
      </button>

      {open && (
        <div className={styles.dropdown}>
          <Link href="/dashboard" className={styles.dropdownItem} onClick={() => setOpen(false)}>
            📊 Dashboard
          </Link>
          <Link href="/pricing" className={styles.dropdownItem} onClick={() => setOpen(false)}>
            ⚡ Upgrade Plan
          </Link>
          <div className={styles.dropdownDivider} />
          <button className={styles.dropdownItem} onClick={() => signOut()} id="sign-out-button">
            🚪 Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
