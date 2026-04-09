'use client';
import { useState, Suspense } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import useEditorStore from '@/store/useEditorStore';
import useDesignStore from '@/store/useDesignStore';
import useViewerStore from '@/store/useViewerStore';
import Button from '@/components/ui/Button';
import styles from '@/components/viewer/Viewer.module.css';
import layoutStyles from '@/components/layout/Layout.module.css';

// Dynamic import to avoid SSR issues with Three.js
const Scene3D = dynamic(() => import('@/components/viewer/Scene3D'), { ssr: false });

const CAMERA_PRESETS = [
  { id: 'perspective', icon: '🎥', label: 'Perspective' },
  { id: 'topDown', icon: '⬇️', label: 'Top Down' },
  { id: 'eyeLevel', icon: '👁', label: 'Eye Level' },
  { id: 'corner', icon: '📐', label: 'Corner' },
];

export default function ViewerPage() {
  const rooms = useEditorStore((s) => s.rooms);
  const activeDesign = useDesignStore((s) => s.activeDesign);
  const { cameraPreset, showWireframe, showGrid, ambientIntensity, directionalIntensity } = useViewerStore();
  const { setCameraPreset, toggleWireframe, toggleGrid, setAmbientIntensity, setDirectionalIntensity } = useViewerStore();
  const [isExporting, setIsExporting] = useState(false);

  if (rooms.length === 0) {
    return (
      <div className={styles.viewerPage}>
        <div className={styles.viewerMain}>
          <div className={styles.viewerEmpty}>
            <div className={styles.viewerEmptyIcon}>🎮</div>
            <h2 className={styles.viewerEmptyTitle}>No Room Data</h2>
            <p className={styles.viewerEmptyDesc}>Create a floor plan in the editor to visualize it in 3D.</p>
            <Link href="/editor">
              <Button variant="primary">Go to Editor →</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.viewerPage}>
      <div className={layoutStyles.sidebar}>
        <div className={layoutStyles.sidebarSection}>
          <div className={layoutStyles.sidebarTitle}>Camera</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CAMERA_PRESETS.map((preset) => (
              <button
                key={preset.id}
                className={`${styles.viewBtn} ${cameraPreset === preset.id ? styles.viewBtnActive : ''}`}
                onClick={() => setCameraPreset(preset.id)}
                title={preset.label}
                style={{ borderRadius: 'var(--radius-sm)', width: 'auto', padding: '6px 10px', fontSize: '0.75rem' }}
              >
                {preset.icon} {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className={layoutStyles.sidebarSection}>
          <div className={layoutStyles.sidebarTitle}>Display</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.813rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              <input type="checkbox" checked={showGrid} onChange={toggleGrid} /> Show Grid
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.813rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              <input type="checkbox" checked={showWireframe} onChange={toggleWireframe} /> Wireframe
            </label>
          </div>
        </div>

        <div className={layoutStyles.sidebarSection}>
          <div className={layoutStyles.sidebarTitle}>Lighting</div>
          <div className={styles.lightingSection}>
            <div className={styles.sliderGroup}>
              <div className={styles.sliderLabel}>
                <span>Ambient</span>
                <span>{Math.round(ambientIntensity * 100)}%</span>
              </div>
              <input type="range" min="0" max="2" step="0.1" value={ambientIntensity} onChange={(e) => setAmbientIntensity(+e.target.value)} className={styles.slider} />
            </div>
            <div className={styles.sliderGroup}>
              <div className={styles.sliderLabel}>
                <span>Directional</span>
                <span>{Math.round(directionalIntensity * 100)}%</span>
              </div>
              <input type="range" min="0" max="2" step="0.1" value={directionalIntensity} onChange={(e) => setDirectionalIntensity(+e.target.value)} className={styles.slider} />
            </div>
          </div>
        </div>

        <div className={styles.vrSection}>
          <div className={layoutStyles.sidebarTitle}>VR / Export</div>
          <Button variant="secondary" size="sm" className={styles.exportBtn} id="export-gltf-btn" onClick={() => {
            // Export triggered via a custom event that the canvas child listens for
            window.dispatchEvent(new CustomEvent('export-gltf'));
          }}>
            📦 Export as GLTF
          </Button>
          <p style={{ fontSize: '0.688rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Download as .glb file for viewing on Meta Quest or other VR headsets.
          </p>
        </div>
      </div>

      <div className={styles.viewerMain}>
        <Suspense fallback={
          <div className={styles.viewerEmpty}>
            <div className={styles.viewerEmptyIcon}>⏳</div>
            <h2 className={styles.viewerEmptyTitle}>Loading 3D Scene...</h2>
          </div>
        }>
          <Scene3D rooms={rooms} />
        </Suspense>

        <div className={styles.viewerControls}>
          {CAMERA_PRESETS.map((preset) => (
            <button
              key={preset.id}
              className={`${styles.viewBtn} ${cameraPreset === preset.id ? styles.viewBtnActive : ''}`}
              onClick={() => setCameraPreset(preset.id)}
              title={preset.label}
            >
              {preset.icon}
            </button>
          ))}
          <div className={styles.viewDivider} />
          <button className={`${styles.viewBtn} ${showGrid ? styles.viewBtnActive : ''}`} onClick={toggleGrid} title="Grid">
            #
          </button>
        </div>
      </div>
    </div>
  );
}
