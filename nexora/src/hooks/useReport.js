import { useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { dailyMetrics } from '../data/dailyMetrics'
import { buildReport } from '../utils/metrics'

export function useReport() {
  const { range } = useApp()
  return useMemo(() => buildReport(dailyMetrics, range), [range])
}
