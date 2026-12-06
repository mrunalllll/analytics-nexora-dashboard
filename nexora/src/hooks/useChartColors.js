import { useApp } from '../context/AppContext'

const palettes = {
  dark: {
    iris: '#8b8cff',
    mint: '#52e0c8',
    apricot: '#ffb770',
    rose: '#ff7090',
    grid: 'rgba(255, 255, 255, 0.07)',
    axis: '#8f95b8',
    muted: 'rgba(255, 255, 255, 0.38)',
    surface: '#0d1022',
  },
  light: {
    iris: '#5556e6',
    mint: '#089182',
    apricot: '#c46c0a',
    rose: '#db2754',
    grid: 'rgba(18, 21, 44, 0.08)',
    axis: '#666c88',
    muted: 'rgba(18, 21, 44, 0.35)',
    surface: '#ffffff',
  },
}

export function useChartColors() {
  const { theme } = useApp()
  return palettes[theme]
}
