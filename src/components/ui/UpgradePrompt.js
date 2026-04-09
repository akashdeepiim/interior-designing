'use client';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import styles from '../auth/Auth.module.css';

export default function UpgradePrompt({ isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Upgrade Your Plan">
      <div className={styles.upgradeContent}>
        <div className={styles.upgradeIcon}>🚀</div>
        <p className={styles.upgradeText}>
          You&apos;ve used your free design. Upgrade to <strong>Pro</strong> for unlimited AI-generated interior designs, VR export, and more.
        </p>
        <div className={styles.upgradeTiers}>
          <div className={styles.tierCard}>
            <h4>Pro</h4>
            <p className={styles.tierPrice}>$9.99<span>/mo</span></p>
            <ul>
              <li>Unlimited AI designs</li>
              <li>VR export (GLTF)</li>
              <li>Priority generation</li>
              <li>All design styles</li>
            </ul>
            <Button variant="primary" size="lg" onClick={() => window.location.href = '/pricing'}>
              Upgrade to Pro
            </Button>
          </div>
        </div>
        <button className={styles.skipLink} onClick={onClose}>Maybe later</button>
      </div>
    </Modal>
  );
}
