'use client';
import { useCallback } from 'react';
import { useThree } from '@react-three/fiber';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter';

/**
 * Hook-based GLTF exporter. Must be called inside a Canvas context.
 */
export function useGLTFExport() {
  const { scene } = useThree();

  const exportScene = useCallback(() => {
    return new Promise((resolve, reject) => {
      const exporter = new GLTFExporter();
      exporter.parse(
        scene,
        (result) => {
          const blob = new Blob([result], { type: 'application/octet-stream' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'design-export.glb';
          link.click();
          URL.revokeObjectURL(url);
          resolve();
        },
        (error) => reject(error),
        { binary: true }
      );
    });
  }, [scene]);

  return exportScene;
}
