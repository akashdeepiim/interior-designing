'use client';
import { useState } from 'react';
import Link from 'next/link';
import useEditorStore from '@/store/useEditorStore';
import FloorPlanUpload from '@/components/editor/FloorPlanUpload';
import Canvas2D from '@/components/editor/Canvas2D';
import ToolBar from '@/components/editor/ToolBar';
import Button from '@/components/ui/Button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import styles from '@/components/editor/Editor.module.css';
import layoutStyles from '@/components/layout/Layout.module.css';

export default function EditorPage() {
  const { floorPlanImage, floorPlanDimensions, rooms, selectedRoom } = useEditorStore();
  const { setSelectedRoom, removeRoom, updateRoom, setLayoutData } = useEditorStore();
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!floorPlanImage) return;
    setAnalyzing(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: floorPlanImage,
          dimensions: floorPlanDimensions,
        }),
      });
      const data = await res.json();
      if (data.data) setLayoutData(data.data);
    } catch (err) {
      console.error('Analysis failed:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  const ROOM_TYPES = ['living-room', 'bedroom', 'kitchen', 'bathroom', 'dining-room', 'office', 'hallway', 'foyer', 'balcony', 'utility', 'pooja', 'study', 'servant', 'wash', 'closet'];

  return (
    <div className={styles.editorPage}>
      <div className={layoutStyles.sidebar}>
        <div className={layoutStyles.sidebarSection}>
          <div className={layoutStyles.sidebarTitle}>Floor Plan</div>
          {floorPlanImage ? (
            <>
              <Button variant="secondary" size="sm" onClick={handleAnalyze} disabled={analyzing} style={{ width: '100%', marginBottom: '12px' }}>
                {analyzing ? <><LoadingSpinner size="sm" /> Analyzing...</> : '🔍 AI Analyze Layout'}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => useEditorStore.getState().reset()} style={{ width: '100%' }}>
                🗑 Clear & Re-upload
              </Button>
            </>
          ) : (
            <p className={styles.emptyState}>Upload a floor plan to get started</p>
          )}
        </div>

        <div className={layoutStyles.sidebarSection}>
          <div className={layoutStyles.sidebarTitle}>Rooms ({rooms.length})</div>
          {rooms.length > 0 ? (
            <div className={styles.roomList}>
              {rooms.map((room) => (
                <div
                  key={room.id}
                  className={`${styles.roomItem} ${selectedRoom === room.id ? styles.roomItemActive : ''}`}
                  onClick={() => setSelectedRoom(room.id)}
                >
                  <div>
                    <div className={styles.roomLabel}>{room.label}</div>
                    <div className={styles.roomType}>{room.type}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className={styles.emptyState}>No rooms detected. Use AI analyze or draw manually.</p>
          )}
        </div>

        {selectedRoom && (() => {
          const room = rooms.find(r => r.id === selectedRoom);
          if (!room) return null;
          return (
            <div className={layoutStyles.sidebarSection}>
              <div className={layoutStyles.sidebarTitle}>Room Properties</div>
              <label style={{ display: 'block', marginBottom: 8, fontSize: '0.813rem', color: 'var(--text-secondary)' }}>
                Label
                <input
                  type="text"
                  value={room.label}
                  onChange={(e) => updateRoom(room.id, { label: e.target.value })}
                  style={{ display: 'block', width: '100%', marginTop: 4, padding: '6px 10px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: '0.813rem' }}
                />
              </label>
              <label style={{ display: 'block', marginBottom: 12, fontSize: '0.813rem', color: 'var(--text-secondary)' }}>
                Type
                <select
                  value={room.type}
                  onChange={(e) => updateRoom(room.id, { type: e.target.value })}
                  style={{ display: 'block', width: '100%', marginTop: 4, padding: '6px 10px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', fontSize: '0.813rem' }}
                >
                  {ROOM_TYPES.map(t => <option key={t} value={t}>{t.replace('-', ' ')}</option>)}
                </select>
              </label>
              <Button variant="danger" size="sm" onClick={() => { removeRoom(room.id); setSelectedRoom(null); }} style={{ width: '100%' }}>
                Delete Room
              </Button>
            </div>
          );
        })()}
      </div>

      <div className={styles.editorMain}>
        <ToolBar />
        {floorPlanImage ? <Canvas2D /> : <FloorPlanUpload />}
        {rooms.length > 0 && (
          <div className={styles.proceedBar}>
            <span className={styles.proceedInfo}>{rooms.length} room{rooms.length !== 1 ? 's' : ''} detected</span>
            <Link href="/design">
              <Button variant="primary" id="proceed-to-design">Generate Designs →</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
