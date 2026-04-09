import { create } from 'zustand';

const useEditorStore = create((set, get) => ({
  // Floor plan image
  floorPlanImage: null,
  floorPlanDimensions: { width: 0, height: 0 },

  // Detected layout
  rooms: [],
  walls: [],
  doors: [],
  windows: [],

  // Tool state
  selectedTool: 'select',
  selectedRoom: null,
  gridVisible: true,
  snapEnabled: true,

  // Canvas state
  zoom: 1,
  panOffset: { x: 0, y: 0 },

  // History
  history: [],
  historyIndex: -1,

  // Actions
  setFloorPlan: (image, dimensions) =>
    set({ floorPlanImage: image, floorPlanDimensions: dimensions }),

  setLayoutData: (data) =>
    set({ rooms: data.rooms || [], walls: data.walls || [], doors: data.doors || [], windows: data.windows || [] }),

  setSelectedTool: (tool) => set({ selectedTool: tool }),
  setSelectedRoom: (room) => set({ selectedRoom: room }),
  toggleGrid: () => set((s) => ({ gridVisible: !s.gridVisible })),
  toggleSnap: () => set((s) => ({ snapEnabled: !s.snapEnabled })),

  setZoom: (zoom) => set({ zoom: Math.max(0.1, Math.min(5, zoom)) }),
  setPanOffset: (offset) => set({ panOffset: offset }),

  addRoom: (room) => {
    const state = get();
    const newRooms = [...state.rooms, { ...room, id: `room-${Date.now()}` }];
    set({ rooms: newRooms });
    get().pushHistory();
  },

  updateRoom: (id, updates) => {
    set((s) => ({ rooms: s.rooms.map((r) => (r.id === id ? { ...r, ...updates } : r)) }));
    get().pushHistory();
  },

  removeRoom: (id) => {
    set((s) => ({ rooms: s.rooms.filter((r) => r.id !== id) }));
    get().pushHistory();
  },

  pushHistory: () => {
    const { rooms, walls, doors, windows, history, historyIndex } = get();
    const snapshot = { rooms: [...rooms], walls: [...walls], doors: [...doors], windows: [...windows] };
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(snapshot);
    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex > 0) {
      const prev = history[historyIndex - 1];
      set({ ...prev, historyIndex: historyIndex - 1 });
    }
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex < history.length - 1) {
      const next = history[historyIndex + 1];
      set({ ...next, historyIndex: historyIndex + 1 });
    }
  },

  reset: () =>
    set({
      floorPlanImage: null,
      floorPlanDimensions: { width: 0, height: 0 },
      rooms: [], walls: [], doors: [], windows: [],
      selectedTool: 'select', selectedRoom: null,
      zoom: 1, panOffset: { x: 0, y: 0 },
      history: [], historyIndex: -1,
    }),
}));

export default useEditorStore;
