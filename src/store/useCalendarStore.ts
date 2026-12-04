import { create } from 'zustand'

interface CalendarState {
  currentDate: Date
  selectedTerm: number | null
  panelOpen: boolean
  sceneReady: boolean
  /** 星盘上是否显示二十四节气点 */
  showTerms: boolean
  setDate: (d: Date) => void
  shiftDate: (days: number) => void
  selectTerm: (idx: number | null) => void
  setPanelOpen: (v: boolean) => void
  setSceneReady: (v: boolean) => void
  toggleTerms: () => void
}

const today = new Date()
today.setHours(0, 0, 0, 0)

export const useCalendarStore = create<CalendarState>((set) => ({
  currentDate: today,
  selectedTerm: null,
  panelOpen: false,
  sceneReady: false,
  showTerms: true,
  setDate: (d) => set({ currentDate: d }),
  shiftDate: (days) =>
    set((s) => {
      const d = new Date(s.currentDate)
      d.setDate(d.getDate() + days)
      return { currentDate: d }
    }),
  selectTerm: (idx) => set({ selectedTerm: idx, panelOpen: idx !== null }),
  setPanelOpen: (v) => set({ panelOpen: v }),
  setSceneReady: (v) => set({ sceneReady: v }),
  toggleTerms: () => set((s) => ({ showTerms: !s.showTerms })),
}))
