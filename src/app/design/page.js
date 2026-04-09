'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import useEditorStore from '@/store/useEditorStore';
import useDesignStore from '@/store/useDesignStore';
import StyleSelector from '@/components/design/StyleSelector';
import DesignControls from '@/components/design/DesignControls';
import DesignGallery from '@/components/design/DesignGallery';
import Button from '@/components/ui/Button';
import UpgradePrompt from '@/components/ui/UpgradePrompt';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import styles from '@/components/design/Design.module.css';
import layoutStyles from '@/components/layout/Layout.module.css';

export default function DesignPage() {
  const { data: session } = useSession();
  const floorPlanImage = useEditorStore((s) => s.floorPlanImage);
  const rooms = useEditorStore((s) => s.rooms);
  const { selectedStyle, isGenerating, designs, activeDesign } = useDesignStore();
  const { setGenerating, setGenerationError, addDesign } = useDesignStore();
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [walkthroughImages, setWalkthroughImages] = useState([]);
  const [isWalkthroughLoading, setIsWalkthroughLoading] = useState(false);

  const handleGenerate = async () => {
    if (!selectedStyle) return;
    setGenerating(true);

    try {
      const { selectedLighting, selectedDensity, selectedMaterials, customPrompt } = useDesignStore.getState();
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          styleId: selectedStyle.id,
          lighting: selectedLighting,
          density: selectedDensity,
          materials: selectedMaterials,
          customPrompt,
        }),
      });

      const data = await res.json();
      if (data.error) {
        if (data.code === 'LIMIT_REACHED') {
          setShowUpgrade(true);
          setGenerating(false);
          return;
        }
        throw new Error(data.error);
      }

      addDesign(data.data);
      setGenerating(false);

      // Auto-generate walkthrough after first design
      handleWalkthrough();
    } catch (err) {
      setGenerationError(err.message);
    }
  };

  const handleWalkthrough = async () => {
    if (!selectedStyle) return;
    setIsWalkthroughLoading(true);

    // Collect unique room types from editor
    const roomTypes = [...new Set(rooms.map((r) => r.type || r.label))].filter(Boolean);
    const typesToGenerate = roomTypes.length > 0
      ? roomTypes.slice(0, 4)
      : ['living-room', 'bedroom', 'kitchen', 'bathroom'];

    try {
      const res = await fetch('/api/walkthrough', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ styleId: selectedStyle.id, roomTypes: typesToGenerate }),
      });
      const data = await res.json();
      if (data.data) setWalkthroughImages(data.data);
    } catch (err) {
      console.error('Walkthrough failed:', err);
    } finally {
      setIsWalkthroughLoading(false);
    }
  };

  if (!floorPlanImage && rooms.length === 0) {
    return (
      <div className={styles.designPage}>
        <div className={styles.designMain}>
          <div className={styles.noFloorPlan}>
            <div className={styles.noFloorPlanIcon}>📐</div>
            <h2 className={styles.noFloorPlanTitle}>No Floor Plan Yet</h2>
            <p className={styles.noFloorPlanDesc}>Upload and annotate a floor plan first to generate designs.</p>
            <Link href="/editor">
              <Button variant="primary">Go to Editor →</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.designPage}>
      <div className={layoutStyles.sidebar}>
        <div className={layoutStyles.sidebarSection}>
          <div className={layoutStyles.sidebarTitle}>Customize</div>
          <DesignControls />
        </div>
      </div>

      <div className={styles.designMain}>
        <h2 style={{ marginBottom: 'var(--space-2)', fontFamily: 'var(--font-heading)' }}>Choose a Style</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-5)', fontSize: '0.875rem' }}>
          Select an interior design style and customize the settings, then generate.
        </p>

        <StyleSelector />

        <div className={styles.designActions}>
          <div>
            {selectedStyle && (
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Selected: <strong style={{ color: 'var(--primary-light)' }}>{selectedStyle.name}</strong>
              </span>
            )}
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button variant="primary" size="lg" disabled={!selectedStyle || isGenerating} onClick={handleGenerate} id="generate-design-btn">
              {isGenerating ? '⏳ Generating...' : '✨ Generate Design'}
            </Button>
            {selectedStyle && designs.length > 0 && (
              <Button variant="secondary" size="lg" disabled={isWalkthroughLoading} onClick={handleWalkthrough}>
                {isWalkthroughLoading ? '⏳ Generating...' : '🏠 Room Walkthrough'}
              </Button>
            )}
            {activeDesign && (
              <Link href="/viewer">
                <Button variant="secondary" size="lg" id="view-3d-btn">🎮 View in 3D →</Button>
              </Link>
            )}
          </div>
        </div>

        <DesignGallery />

        {/* Walkthrough Gallery */}
        {(walkthroughImages.length > 0 || isWalkthroughLoading) && (
          <section style={{ marginTop: 'var(--space-8)' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-4)', fontSize: '1.25rem' }}>
              🏠 Room Walkthrough — {selectedStyle?.name}
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', fontSize: '0.875rem' }}>
              AI-generated interior views of each room in your selected design style.
            </p>

            {isWalkthroughLoading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-6)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-4)' }}>
                <LoadingSpinner size="md" />
                <span style={{ color: 'var(--text-secondary)' }}>Generating room previews... This may take a moment.</span>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--space-4)' }}>
              {walkthroughImages.map((img, i) => (
                <div key={i} style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', background: 'var(--bg-secondary)' }}>
                  <img
                    src={img.url}
                    alt={`${img.room} in ${selectedStyle?.name} style`}
                    style={{ width: '100%', height: '220px', objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ padding: 'var(--space-3)' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', textTransform: 'capitalize' }}>
                      {img.room.replace('-', ' ')}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {selectedStyle?.name} style
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <UpgradePrompt isOpen={showUpgrade} onClose={() => setShowUpgrade(false)} />
    </div>
  );
}
