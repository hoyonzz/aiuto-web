import { useEffect, useRef, useState } from 'react'
import './App.css'
import { getToken, clearToken } from './api'
import LoginScreen from './components/LoginScreen'
import WeekView from './components/WeekView'
import ComingSoon from './components/ComingSoon'
import SettingsScreen from './components/SettingsScreen'
import BottomNav from './components/BottomNav'
import WriteButton from './components/WriteButton'
import WriteSheet from './components/WriteSheet'
import EditSheet from './components/EditSheet'

function App() {
  const [loggedIn, setLoggedIn] = useState(getToken() !== null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [view, setView] = useState('week')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [writeOpen, setWriteOpen] = useState(false)
  const writeButtonRef = useRef(null)

  const [editOpen, setEditOpen] = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [changedKeys, setChangedKeys] = useState([])
  // 고치기를 닫은 뒤 초점을 돌려줄 곳: { opener, key, refreshKey }
  const returnRef = useRef(null)

  const focusCard = (key) => {
    const card = document.querySelector(`[data-card="${key}"]`)
    const target = card ?? writeButtonRef.current
    target?.focus()
  }

  const openEdit = (type, item, opener) => {
    returnRef.current = { opener, key: `${type}:${item.id}` }
    setWriteOpen(false)
    setEditTarget((prev) => ({ type, item, seq: (prev?.seq ?? 0) + 1 }))
    setEditOpen(true)
  }

  // 고치거나 지운 뒤에는 다시 불러온 화면에서 카드를 찾는다
  const handleSaved = (key) => {
    returnRef.current = { key, refreshKey: refreshKey + 1 }
    setChangedKeys((keys) => [...keys, key])
    setRefreshKey((k) => k + 1)
    setEditOpen(false)
  }

  const handleLoaded = (loadedKey) => {
    // 저장한 뒤에 부른 것이 아니면 아직 옛 화면이다
    const wanted = returnRef.current?.refreshKey
    if (editOpen || wanted === undefined || loadedKey < wanted) return
    focusCard(returnRef.current.key)
    returnRef.current = null
  }

  // 뒤 화면의 inert가 풀린 다음에 초점을 옮긴다
  useEffect(() => {
    const back = returnRef.current
    if (editOpen || !back) return
    if (back.opener) {
      // 바꾸지 않고 닫았으면 눌렀던 곳으로
      if (back.opener.isConnected) back.opener.focus()
      else focusCard(back.key)
    } else if (view === 'week') {
      return
    } else {
      writeButtonRef.current?.focus()
    }
    returnRef.current = null
  }, [editOpen, view])

  // 시트를 닫으면 키보드 초점을 적기 버튼으로 되돌린다
  const closeWrite = () => {
    setWriteOpen(false)
    writeButtonRef.current?.focus()
  }

  const handleLogout = () => {
    clearToken()
    setLoggedIn(false)
    setSettingsOpen(false)
    setWriteOpen(false)
    setEditOpen(false)
  }

  let screen
  if (settingsOpen) {
    screen = <SettingsScreen onClose={() => setSettingsOpen(false)} onLogout={handleLogout} />
  } else if (view === 'week') {
    screen = (
      <WeekView
        refreshKey={refreshKey}
        onOpenSettings={() => setSettingsOpen(true)}
        onEdit={openEdit}
        onLoaded={handleLoaded}
      />
    )
  } else {
    screen = <ComingSoon />
  }

  return (
    <div className="frame">
      <div className="paper">
        {loggedIn ? (
          <>
            <div className="screen" inert={editOpen}>{screen}</div>
            {!settingsOpen && (
              <div className="dock" inert={editOpen}>
                <BottomNav view={view} onChange={setView} />
                <WriteButton ref={writeButtonRef} onClick={() => setWriteOpen(true)} />
              </div>
            )}
            <WriteSheet
              open={writeOpen}
              hideBubble={settingsOpen}
              inertBubble={editOpen}
              changedKeys={changedKeys}
              onEdit={openEdit}
              onOpen={() => setWriteOpen(true)}
              onClose={closeWrite}
              onDone={() => setRefreshKey((key) => key + 1)}
            />
            <EditSheet
              open={editOpen}
              target={editTarget}
              onClose={() => setEditOpen(false)}
              onSaved={handleSaved}
              onFailed={() => setRefreshKey((key) => key + 1)}
            />
          </>
        ) : (
          <LoginScreen onLogin={() => setLoggedIn(true)} />
        )}
      </div>
    </div>
  )
}

export default App
