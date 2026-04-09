import { create } from 'zustand';

const useViewerStore = create((set) => ({
  // Camera
  cameraPreset: 'perspective',
  cameraPosition: [8, 6, 8],
  cameraTarget: [0, 0, 0],

  // Scene
  selectedObject: null,
  showWireframe: false,
  showGrid: true,
  ambientIntensity: 0.6,
  directionalIntensity: 0.8,

  // VR
  vrSupported: false,
  vrActive: false,

  // Export
  isExporting: false,

  // Actions
  setCameraPreset: (preset) => {
    const presets = {
      perspective: { cameraPosition: [8, 6, 8], cameraTarget: [0, 0, 0] },
      topDown: { cameraPosition: [0, 12, 0], cameraTarget: [0, 0, 0] },
      eyeLevel: { cameraPosition: [8, 1.7, 0], cameraTarget: [0, 1.7, 0] },
      corner: { cameraPosition: [6, 4, 6], cameraTarget: [0, 1, 0] },
    };
    set({ cameraPreset: preset, ...(presets[preset] || {}) });
  },

  setCameraPosition: (pos) => set({ cameraPosition: pos }),
  setCameraTarget: (target) => set({ cameraTarget: target }),
  setSelectedObject: (obj) => set({ selectedObject: obj }),
  toggleWireframe: () => set((s) => ({ showWireframe: !s.showWireframe })),
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  setAmbientIntensity: (v) => set({ ambientIntensity: v }),
  setDirectionalIntensity: (v) => set({ directionalIntensity: v }),
  setVrSupported: (v) => set({ vrSupported: v }),
  setVrActive: (v) => set({ vrActive: v }),
  setExporting: (v) => set({ isExporting: v }),
}));

export default useViewerStore;
