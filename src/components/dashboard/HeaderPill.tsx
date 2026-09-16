'use client'

import { useEffect, useRef, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { LoginIcon, SettingsIcon } from '@/components/icons'

export function HeaderPill({
  time,
  date,
  weekday,
  wCity,
  onLocationClick,
  weatherEditOpen,
  cityInput,
  onCityInputChange,
  onCitySave,
  onWeatherEditCancel,
  wIcon,
  tempC,
  wDesc,
  onRefresh,
  showWeather,
  user,
  onLogout,
  onLogin,
  onPreferencesClick,
}: {
  time: string
  date: string
  weekday: string
  wCity: string
  onLocationClick: () => void
  weatherEditOpen: boolean
  cityInput: string
  onCityInputChange: (value: string) => void
  onCitySave: () => void
  onWeatherEditCancel: () => void
  wIcon: string
  tempC: number | null
  wDesc: string
  onRefresh: () => void
  showWeather: boolean
  user: User | null | undefined
  onLogout: () => void
  onLogin: () => void
  onPreferencesClick: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <div className="header-pill">
      <div className="pill-seg pill-time">
        <span className="pill-primary">{time}</span>
        <span className="pill-sep">|</span>
        <span className="pill-primary">{date}</span>
        <span className="pill-sub">{weekday}</span>
      </div>

      {showWeather && (
        <>
          <div className="pill-divider" />

          <div className="pill-seg pill-location">
            <span className="pill-sub pill-location-label" onClick={onLocationClick}>
              {wCity}
            </span>
            <div className={'weather-edit' + (weatherEditOpen ? ' active' : '')}>
              <input
                type="text"
                placeholder="city name"
                value={cityInput}
                onChange={(e) => onCityInputChange(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onCitySave()}
              />
              <button onClick={onCitySave}>save</button>
              <button className="cancel" onClick={onWeatherEditCancel}>
                x
              </button>
            </div>
          </div>

          <div className="pill-divider" />

          <div className="pill-seg pill-weather">
            <span className="pill-icon">{wIcon}</span>
            <span className="pill-primary">{tempC === null ? '--°' : `${tempC}°C`}</span>
            <span className="pill-sub">{wDesc}</span>
          </div>

          <div className="pill-divider" />

          <button className="pill-action-btn" title="refresh weather" onClick={onRefresh}>
            ⟳
          </button>
        </>
      )}

      {user ? (
        <div className="pill-seg pill-account" ref={menuRef}>
          <button className="pill-action-btn" title="account settings" onClick={() => setMenuOpen((o) => !o)}>
            <SettingsIcon />
          </button>
          <div className={'account-menu' + (menuOpen ? ' active' : '')}>
            <div className="account-menu-user">
              <span className="account-menu-email">{user.email}</span>
            </div>
            <div className="account-menu-divider" />
            <button
              className="account-menu-item"
              onClick={() => {
                setMenuOpen(false)
                onPreferencesClick()
              }}
            >
              <SettingsIcon /> preferences
            </button>
            <button
              className="account-menu-item danger"
              onClick={() => {
                setMenuOpen(false)
                onLogout()
              }}
            >
              ⏻ log out
            </button>
          </div>
        </div>
      ) : user === null ? (
        <button className="pill-action-btn" title="log in" onClick={onLogin}>
          <LoginIcon />
        </button>
      ) : null}
    </div>
  )
}
