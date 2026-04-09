'use client';
import useEditorStore from '@/store/useEditorStore';
import styles from './Editor.module.css';

const TOOLS = [
  { id: 'select', icon: '🔲', label: 'Select / Pan' },
  { id: 'rectangle', icon: '⬜', label: 'Draw Room' },
  { id: 'add_door', icon: '🚪', label: 'Add Door' },
  { id: 'add_window', icon: '🪟', label: 'Add Window' },
];

export default function ToolBar() {
  const { selectedTool, gridVisible, zoom, history, historyIndex } = useEditorStore();
  const { setSelectedTool, toggleGrid, setZoom, undo, redo } = useEditorStore();

  return (
    <div className={styles.toolbar} id="editor-toolbar">
      <div className={styles.toolGroup}>
        {TOOLS.map((tool) => (
          <button
            key={tool.id}
            className={`${styles.toolBtn} ${selectedTool === tool.id ? styles.toolBtnActive : ''}`}
            onClick={() => setSelectedTool(tool.id)}
            title={tool.label}
          >
            {tool.icon}
          </button>
        ))}
      </div>

      <div className={styles.toolGroup}>
        <button className={styles.toolBtn} onClick={undo} disabled={historyIndex <= 0} title="Undo">↩️</button>
        <button className={styles.toolBtn} onClick={redo} disabled={historyIndex >= history.length - 1} title="Redo">↪️</button>
      </div>

      <button className={`${styles.toolBtn} ${gridVisible ? styles.toolBtnActive : ''}`} onClick={toggleGrid} title="Toggle Grid">
        #
      </button>

      <div className={styles.toolSpacer} />

      <button className={styles.toolBtn} onClick={() => setZoom(zoom - 0.1)} title="Zoom Out">−</button>
      <span className={styles.zoomDisplay}>{Math.round(zoom * 100)}%</span>
      <button className={styles.toolBtn} onClick={() => setZoom(zoom + 0.1)} title="Zoom In">+</button>
    </div>
  );
}
