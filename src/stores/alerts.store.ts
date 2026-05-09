import { create } from 'zustand'

interface AlertCount {
  count:    number
  critical: number
}

interface AlertsState {
  alertCount:   AlertCount
  lastFetched:  number | null
  setAlertCount: (count: AlertCount) => void
}

export const useAlertsStore = create<AlertsState>((set) => ({
  alertCount:  { count: 0, critical: 0 },
  lastFetched: null,

  setAlertCount: (count) =>
    set({ alertCount: count, lastFetched: Date.now() }),
}))