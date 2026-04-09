import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { DESIGN_STYLES } from '@/lib/constants';
import styles from './page.module.css';

const FEATURES = [
  { icon: '📐', title: 'Upload Floor Plans', desc: 'Upload any floor plan image and our AI instantly analyzes room layouts, walls, doors, and windows.' },
  { icon: '🎨', title: 'AI Design Generation', desc: 'Generate stunning interior designs in 10+ styles — from Modern Minimalist to Mediterranean — powered by GPT Image.' },
  { icon: '🎮', title: '3D Visualization', desc: 'Walk through your designs in an interactive 3D viewer with customizable lighting and camera angles.' },
  { icon: '🥽', title: 'VR Ready Export', desc: 'Export your 3D designs as GLTF files and view them on Meta Quest VR headsets for full immersion.' },
];

const STEPS = [
  { title: 'Upload', desc: 'Drop your floor plan image or draw from scratch using our 2D editor.' },
  { title: 'Choose Style', desc: 'Pick from 10+ curated interior design styles and customize materials, lighting, and density.' },
  { title: 'Generate', desc: 'AI creates photorealistic interior designs tailored to your floor plan and preferences.' },
  { title: 'Visualize', desc: 'Explore in 3D, make adjustments, and export for VR headset viewing.' },
];

export default function LandingPage() {
  return (
    <main className={styles.landing}>
      {/* Hero */}
      <section className={styles.hero} id="hero">
        <div className={styles.heroBg}>
          <div className={styles.heroGrid} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            ✨ <span>Powered by AI</span>
          </div>
          <h1 className={styles.heroTitle}>
            Transform Floor Plans into{' '}
            <span className="gradient-text">Stunning Interiors</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Upload your floor plan, choose a design style, and watch AI generate beautiful interior designs. 
            Visualize in 3D, customize every detail, and export for VR.
          </p>
          <div className={styles.heroActions}>
            <Link href="/editor">
              <Button variant="primary" size="lg" id="cta-start-designing">
                Start Designing →
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button variant="secondary" size="lg">
                How It Works
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features} id="features">
        <h2 className={styles.featuresTitle}>Everything You Need</h2>
        <p className={styles.featuresSubtitle}>
          A complete AI-powered interior design platform from floor plan to VR walkthrough.
        </p>
        <div className={styles.featuresGrid}>
          {FEATURES.map((f) => (
            <Card key={f.title} hover className={styles.featureCard}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <h3 className={styles.featureTitle}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className={styles.howItWorks} id="how-it-works">
        <div className={styles.howInner}>
          <h2 className={styles.howTitle}>How It Works</h2>
          <div className={styles.howSteps}>
            {STEPS.map((s) => (
              <div key={s.title} className={styles.howStep}>
                <h3 className={styles.howStepTitle}>{s.title}</h3>
                <p className={styles.howStepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Styles Preview */}
      <section className={styles.stylesPreview} id="styles">
        <h2 className={styles.stylesTitle}>10+ Design Styles</h2>
        <p className={styles.stylesSubtitle}>Choose from curated aesthetics for every taste</p>
        <div className={styles.stylesGrid}>
          {DESIGN_STYLES.map((style) => (
            <div key={style.id} className={styles.styleChip}>
              <div className={styles.styleColors}>
                {style.colors.map((c, i) => (
                  <div key={i} className={styles.styleColor} style={{ background: c }} />
                ))}
              </div>
              <span className={styles.styleName}>{style.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <h2 className={styles.ctaTitle}>Ready to Design Your Space?</h2>
        <p className={styles.ctaSubtitle}>Start with one free AI-generated design. No credit card required.</p>
        <Link href="/editor">
          <Button variant="primary" size="lg" id="cta-bottom">
            Get Started Free →
          </Button>
        </Link>
      </section>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} DesignAI. AI-powered interior design platform.
      </footer>
    </main>
  );
}
