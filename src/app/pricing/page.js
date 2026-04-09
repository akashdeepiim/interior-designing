import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import styles from './pricing.module.css';

export const metadata = { title: 'Pricing — DesignAI' };

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    features: ['1 AI-generated design', 'Floor plan upload', '2D editor', '3D preview', 'Basic styles'],
    cta: 'Get Started',
    href: '/editor',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$9.99',
    period: '/month',
    features: ['Unlimited AI designs', 'All 10+ design styles', 'VR export (GLTF/GLB)', 'Priority generation', 'Advanced customization', 'Project history'],
    cta: 'Upgrade to Pro',
    href: '#',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: '$49.99',
    period: '/month',
    features: ['Everything in Pro', 'Team collaboration', 'API access', 'Custom model training', 'White-label export', 'Dedicated support'],
    cta: 'Contact Sales',
    href: '#',
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <main className={styles.pricing}>
      <div className={styles.pricingInner}>
        <h1 className={styles.pricingTitle}>Simple, Transparent Pricing</h1>
        <p className={styles.pricingSubtitle}>Start free, upgrade when you need more.</p>

        <div className={styles.plansGrid}>
          {PLANS.map((plan) => (
            <Card key={plan.name} className={`${styles.planCard} ${plan.highlight ? styles.planHighlight : ''}`}>
              {plan.highlight && <div className={styles.planBadge}>Most Popular</div>}
              <h2 className={styles.planName}>{plan.name}</h2>
              <div className={styles.planPrice}>
                {plan.price}<span className={styles.planPeriod}>{plan.period}</span>
              </div>
              <ul className={styles.planFeatures}>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href={plan.href}>
                <Button variant={plan.highlight ? 'primary' : 'secondary'} size="lg" style={{ width: '100%' }}>
                  {plan.cta}
                </Button>
              </Link>
            </Card>
          ))}
        </div>

        <div className={styles.faq}>
          <h2 style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>FAQ</h2>
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}>
              <h3>What counts as a design generation?</h3>
              <p>Each time AI generates an interior design image from your floor plan, it counts as one generation.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Can I export for VR on the free plan?</h3>
              <p>3D preview is free, but GLTF/GLB export for VR headsets requires the Pro plan.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>What VR headsets are supported?</h3>
              <p>Exported GLTF files are compatible with Meta Quest 2, 3, and Pro via the Quest Browser.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Can I cancel anytime?</h3>
              <p>Yes, you can cancel your subscription at any time. Your projects remain accessible.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
