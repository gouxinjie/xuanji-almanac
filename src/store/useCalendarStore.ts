import { create } from 'zustand'

interface CalendarState {
  currentDate: Date
  /** 选中节气：首页节气面板、节气页与星盘共用，null 表示跟随当前日期 */
  selectedTerm: number | null
  /** 首屏 UI（求签匾额等）是否可以显示：星盘就绪、加载超时或加载失败都会置为 true */
  uiReady: boolean
  /** 星盘上是否显示二十四节气点 */
  showTerms: boolean
  setDate: (d: Date) => void
  shiftDate: (days: number) => void
  selectTerm: (idx: number | null) => void
  setUiReady: (v: boolean) => void
  toggleTerms: () => void
}

const today = new Date()
today.setHours(0, 0, 0, 0)

export const useCalendarStore = create<CalendarState>((set) => ({
  currentDate: today,
  selectedTerm: null,
  uiReady: false,
  showTerms: true,
  // 只关心「哪一天」：统一归零到当日零点，避免带时分导致「后 N 天」算错
  setDate: (d) => set({ currentDate: new Date(d.getFullYear(), d.getMonth(), d.getDate()) }),
  shiftDate: (days) =>
    set((s) => {
      const d = new Date(s.currentDate)
      d.setDate(d.getDate() + days)
      return { currentDate: d }
    }),
  selectTerm: (idx) => set({ selectedTerm: idx }),
  setUiReady: (v) => set({ uiReady: v }),
  toggleTerms: () => set((s) => ({ showTerms: !s.showTerms })),
}))
