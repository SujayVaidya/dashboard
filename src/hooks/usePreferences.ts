'use client'

import { useCallback, useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { apiFetch } from '@/lib/dashboardUtils'

export interface Preferences {
  showChecklist: boolean
  showMatchPill: boolean
  showWeatherPill: boolean
}

const DEFAULT_PREFS: Preferences = {
  showChecklist: true,
  showMatchPill: true,
  showWeatherPill: true,
}

export function usePreferences(user: User | null | undefined) {
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFS)
  const [prefsOpen, setPrefsOpen] = useState(false)

  useEffect(() => {
    if (!user) {
      setPrefs(DEFAULT_PREFS)
      return
    }
    apiFetch<Partial<Preferences>>('/api/preferences')
      .then((remote) => setPrefs({ ...DEFAULT_PREFS, ...remote }))
      .catch((e) => console.error('load preferences failed', e))
  }, [user])

  const togglePref = useCallback(
    (key: keyof Preferences) => {
      if (!user) return
      setPrefs((prev) => {
        const next = { ...prev, [key]: !prev[key] }
        apiFetch('/api/preferences', { method: 'PUT', body: JSON.stringify({ [key]: next[key] }) }).catch((e) =>
          console.error('save preference failed', e),
        )
        return next
      })
    },
    [user],
  )

  const openPrefs = useCallback(() => setPrefsOpen(true), [])
  const closePrefs = useCallback(() => setPrefsOpen(false), [])

  return { prefs, togglePref, prefsOpen, openPrefs, closePrefs }
}
