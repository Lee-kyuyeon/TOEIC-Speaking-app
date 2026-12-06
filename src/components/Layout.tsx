import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { stopSpeaking } from '../lib/tts'

const NAV = [
  { to: '/', label: '홈', icon: '⌂', end: true },
  { to: '/exam', label: '시험 정보', icon: 'ⓘ' },
  { to: '/register', label: '접수', icon: '✎' },
  { to: '/study', label: '학습', icon: '☰' },
  { to: '/practice', label: '실전', icon: '◉' },
]

export default function Layout() {
  const { pathname } = useLocation()
  const [storageError, setStorageError] = useState(false)
  useEffect(() => {
    const onError = () => setStorageError(true)
    window.addEventListener('toeic-sp-storage-error', onError)
    return () => window.removeEventListener('toeic-sp-storage-error', onError)
  }, [])
  useEffect(() => {
    window.scrollTo(0, 0)
    stopSpeaking()
  }, [pathname])
  const inTest = pathname.startsWith('/practice/run')
  return (
    <div className="app">
      <main className="content">
        {storageError && <div className="notice warn" role="alert">학습 기록을 저장하지 못했어요. 브라우저 저장 공간과 사이트 저장 권한을 확인해 주세요. 현재 기록은 화면을 닫으면 사라질 수 있어요.</div>}
        <Outlet />
      </main>
      {!inTest && (
        <nav className="tabbar" aria-label="주요 메뉴">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
              <span className="tab-icon" aria-hidden>
                {n.icon}
              </span>
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  )
}
