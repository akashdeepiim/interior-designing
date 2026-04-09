'use client';
import useDesignStore from '@/store/useDesignStore';
import { DENSITY_OPTIONS, LIGHTING_MOODS, MATERIAL_PREFS } from '@/lib/constants';
import styles from './Design.module.css';

export default function DesignControls() {
  const { selectedLighting, selectedDensity, selectedMaterials, customPrompt } = useDesignStore();
  const { setSelectedLighting, setSelectedDensity, setSelectedMaterials, setCustomPrompt } = useDesignStore();

  const toggleMaterial = (id) => {
    setSelectedMaterials(
      selectedMaterials.includes(id)
        ? selectedMaterials.filter((m) => m !== id)
        : [...selectedMaterials, id]
    );
  };

  return (
    <div>
      <div className={styles.controlGroup}>
        <label className={styles.controlLabel}>Furniture Density</label>
        <div className={styles.optionGrid}>
          {DENSITY_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              className={`${styles.optionBtn} ${selectedDensity === opt.id ? styles.optionBtnActive : ''}`}
              onClick={() => setSelectedDensity(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.controlGroup}>
        <label className={styles.controlLabel}>Lighting Mood</label>
        <div className={styles.optionGrid}>
          {LIGHTING_MOODS.map((mood) => (
            <button
              key={mood.id}
              className={`${styles.optionBtn} ${selectedLighting === mood.id ? styles.optionBtnActive : ''}`}
              onClick={() => setSelectedLighting(mood.id)}
            >
              {mood.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.controlGroup}>
        <label className={styles.controlLabel}>Material Preferences</label>
        <div className={styles.optionGrid}>
          {MATERIAL_PREFS.map((mat) => (
            <button
              key={mat.id}
              className={`${styles.optionBtn} ${selectedMaterials.includes(mat.id) ? styles.optionBtnActive : ''}`}
              onClick={() => toggleMaterial(mat.id)}
            >
              {mat.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.controlGroup}>
        <label className={styles.controlLabel}>Custom Instructions</label>
        <textarea
          className={styles.promptInput}
          placeholder="e.g., Add a large bookshelf, use teal accents, include indoor plants..."
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
        />
      </div>
    </div>
  );
}
