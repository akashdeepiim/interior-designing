'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import SignInButton from '../auth/SignInButton';
import UserMenu from '../auth/UserMenu';
import styles from './Layout.module.css';

const NAV_LINKS = [
  { href: '/editor', label: 'Editor' },
  { href: '/design', label: 'AI Design' },
  { href: '/viewer', label: '3D View' },
  { href: '/dashboard', label: 'Dashboard' },
];

export default function Header() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <header className={styles.header} id="app-header">
      <Link href="/" className={styles.logo}>
        <span className={styles.logoIcon}>🏠</span>
        DesignAI
      </Link>

      <nav className={styles.nav}>
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${styles.navLink} ${pathname?.startsWith(link.href) ? styles.navLinkActive : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className={styles.actions}>
        {session?.user ? (
          <UserMenu user={session.user} />
        ) : (
          <SignInButton />
        )}
      </div>
    </header>
  );
}
