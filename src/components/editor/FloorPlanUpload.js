'use client';
import { useRef, useCallback, useState } from 'react';
import useEditorStore from '@/store/useEditorStore';
import { MAX_FILE_SIZE, ACCEPTED_FORMATS } from '@/lib/constants';
import styles from './Editor.module.css';

export default function FloorPlanUpload() {
  const setFloorPlan = useEditorStore((s) => s.setFloorPlan);
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef(null);

  const processFile = useCallback((file) => {
    if (!ACCEPTED_FORMATS.includes(file.type)) {
      alert('Please upload a PNG, JPEG, or WebP image.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      alert('File size must be under 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setFloorPlan(e.target.result, { width: img.naturalWidth, height: img.naturalHeight });
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }, [setFloorPlan]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) processFile(file);
  };

  return (
    <div className={styles.uploadOverlay}>
      <div
        className={`${styles.dropZone} ${isDragging ? styles.dropZoneActive : ''}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
        id="floor-plan-upload"
      >
        <div className={styles.dropIcon}>📐</div>
        <div className={styles.dropTitle}>Upload Your Floor Plan</div>
        <div className={styles.dropSubtitle}>Drag and drop an image or click to browse</div>
        <div className={styles.dropFormats}>
          <span className={styles.formatTag}>PNG</span>
          <span className={styles.formatTag}>JPEG</span>
          <span className={styles.formatTag}>WebP</span>
        </div>
        <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" className={styles.fileInput} onChange={handleFileChange} />
      </div>
    </div>
  );
}
