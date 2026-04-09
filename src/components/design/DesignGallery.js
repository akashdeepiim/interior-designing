'use client';
import useDesignStore from '@/store/useDesignStore';
import Card from '@/components/ui/Card';
import styles from './Design.module.css';

export default function DesignGallery() {
  const { designs, activeDesign, isGenerating } = useDesignStore();
  const setActiveDesign = useDesignStore((s) => s.setActiveDesign);

  if (isGenerating) {
    return (
      <div className={styles.generatingOverlay}>
        <div className={styles.generatingIcon}>🎨</div>
        <div className={styles.generatingText}>Generating Your Design...</div>
        <div className={styles.generatingSubtext}>AI is creating a beautiful interior based on your preferences</div>
      </div>
    );
  }

  if (designs.length === 0) return null;

  return (
    <div className={styles.gallery}>
      <h3 className={styles.galleryTitle}>Generated Designs</h3>
      <div className={styles.galleryGrid}>
        {designs.map((design, i) => (
          <Card
            key={design.id || i}
            hover
            className={`${styles.designCard} ${activeDesign?.id === design.id ? styles.designCardActive : ''}`}
            onClick={() => setActiveDesign(design)}
          >
            <img src={design.imageUrl} alt={`${design.style} design`} className={styles.designImage} loading="lazy" />
            <div className={styles.designMeta}>
              <div className={styles.designStyle}>{design.style}</div>
              <div className={styles.designDate}>{new Date(design.createdAt).toLocaleString()}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
