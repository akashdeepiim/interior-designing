'use client';
import { DESIGN_STYLES } from '@/lib/constants';
import useDesignStore from '@/store/useDesignStore';
import Card from '@/components/ui/Card';
import styles from './Design.module.css';

export default function StyleSelector() {
  const selectedStyle = useDesignStore((s) => s.selectedStyle);
  const setSelectedStyle = useDesignStore((s) => s.setSelectedStyle);

  return (
    <div>
      <div className={styles.styleGrid}>
        {DESIGN_STYLES.map((style) => (
          <Card
            key={style.id}
            hover
            className={`${styles.styleCard} ${selectedStyle?.id === style.id ? styles.styleCardActive : ''}`}
            onClick={() => setSelectedStyle(style)}
          >
            <div className={styles.styleColors}>
              {style.colors.map((c, i) => (
                <div key={i} className={styles.styleColor} style={{ background: c }} />
              ))}
            </div>
            <div className={styles.styleName}>{style.name}</div>
            <div className={styles.styleDesc}>{style.description}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
