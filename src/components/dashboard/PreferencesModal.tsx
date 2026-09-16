'use client'

import type { Preferences } from '@/hooks/usePreferences'

export function PreferencesModal({
  open,
  prefs,
  onToggle,
  onClose,
}: {
  open: boolean
  prefs: Preferences
  onToggle: (key: keyof Preferences) => void
  onClose: () => void
}) {
  if (!open) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal prefs-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-title">Preferences</div>
        <p className="modal-text">Choose what shows up on your dashboard.</p>
        <div className="prefs-list">
          <label className="pref-row">
            <span>Checklist</span>
            <input type="checkbox" checked={prefs.showChecklist} onChange={() => onToggle('showChecklist')} />
          </label>
          <label className="pref-row">
            <span>Match schedule pill</span>
            <input type="checkbox" checked={prefs.showMatchPill} onChange={() => onToggle('showMatchPill')} />
          </label>
          <label className="pref-row">
            <span>Weather pill</span>
            <input type="checkbox" checked={prefs.showWeatherPill} onChange={() => onToggle('showWeatherPill')} />
          </label>
        </div>
        <div className="modal-actions">
          <button className="cancel" onClick={onClose}>
            close
          </button>
        </div>
      </div>
    </div>
  )
}
