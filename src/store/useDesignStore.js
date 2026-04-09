import { create } from 'zustand';

const useDesignStore = create((set) => ({
  // Selected options
  selectedStyle: null,
  selectedLighting: 'natural',
  selectedDensity: 'balanced',
  selectedMaterials: ['wood'],
  customPrompt: '',

  // Generated designs
  designs: [],
  activeDesign: null,

  // Loading
  isGenerating: false,
  generationError: null,
  generationProgress: 0,

  // Actions
  setSelectedStyle: (style) => set({ selectedStyle: style }),
  setSelectedLighting: (lighting) => set({ selectedLighting: lighting }),
  setSelectedDensity: (density) => set({ selectedDensity: density }),
  setSelectedMaterials: (materials) => set({ selectedMaterials: materials }),
  setCustomPrompt: (prompt) => set({ customPrompt: prompt }),

  addDesign: (design) => set((s) => ({ designs: [...s.designs, design] })),
  setActiveDesign: (design) => set({ activeDesign: design }),
  clearDesigns: () => set({ designs: [], activeDesign: null }),

  setGenerating: (loading) => set({ isGenerating: loading, generationError: null }),
  setGenerationError: (error) => set({ generationError: error, isGenerating: false }),
  setGenerationProgress: (progress) => set({ generationProgress: progress }),

  reset: () =>
    set({
      selectedStyle: null, selectedLighting: 'natural',
      selectedDensity: 'balanced', selectedMaterials: ['wood'],
      customPrompt: '', designs: [], activeDesign: null,
      isGenerating: false, generationError: null, generationProgress: 0,
    }),
}));

export default useDesignStore;
