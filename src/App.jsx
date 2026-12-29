import { useEffect, useRef, useState } from 'react'
import './App.css'
import { getToken, clearToken } from './api'
import LoginScreen from './components/LoginScreen'
import { toDateText } from './week'
import WeekView from './components/WeekView'
import DayView from './components/DayView'
import MemoView from './components/MemoView'
import MonthView from './components/MonthView'
import SettingsScreen from './components/SettingsScreen'
import BottomNav from './components/BottomNav'
import WriteButton from './components/WriteButton'
import WriteSheet from './components/WriteSheet'
import EditSheet from './components/EditSheet'

// 메뉴를 누르면 언제나 오늘(또는 고른 날)부터 보여 준다
function startAt(view, day = toDateText(new Date())) {
  return { view, day, month: day.slice(0, 7), selected: day }
}

function App() {
  const [loggedIn, setLoggedIn] = useState(getToken() !== null)
  const [refreshKey, setRefreshKey] = useState(0)
  // 어느 화면에서 어느 날·달을 보는지. seq가 바뀌면 화면을 처음부터 다시 그린다
  const [nav, setNav] = useState(() => ({ ...startAt('week'), seq: 0, focusName: false }))
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [writeOpen, setWriteOpen] = useState(false)
  const writeButtonRef = useRef(null)

  const [editOpen, setEditOpen] = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [changedKeys, setChangedKeys] = useState([])
  // 고치기를 닫은 뒤 초점을 돌려줄 곳: { opener, key, refreshKey }
  const returnRef = useRef(null)

  const goTo = (view, day, focusName = false) => {
    setNav((prev) => ({ ...startAt(view, day), seq: prev.seq + 1, focusName }))
  }

  const closeSettings = () => {
    setSettingsOpen(false)
    goTo(nav.view)
  }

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
    } else {
      // 고치거나 지웠으면 다시 불러온 뒤에 handleLoaded가 옮긴다
      return
    }
    returnRef.current = null
  }, [editOpen])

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

  // 네 화면에 똑같이 주는 것
  const viewProps = {
    refreshKey,
    onOpenSettings: () => setSettingsOpen(true),
    onEdit: openEdit,
    onLoaded: handleLoaded,
  }

  let screen
  if (settingsOpen) {
    screen = <SettingsScreen onClose={closeSettings} onLogout={handleLogout} />
  } else if (nav.view === 'week') {
    screen = <WeekView {...viewProps} onOpenDay={(day) => goTo('day', day, true)} />
  } else if (nav.view === 'day') {
    screen = (
      <DayView
        {...viewProps}
        date={nav.day}
        onChangeDate={(day) => setNav((prev) => ({ ...prev, day }))}
        focusName={nav.focusName}
      />
    )
  } else if (nav.view === 'month') {
    screen = (
      <MonthView
        {...viewProps}
        month={nav.month}
        selected={nav.selected}
        onChange={(changes) => setNav((prev) => ({ ...prev, ...changes }))}
      />
    )
  } else {
    screen = <MemoView {...viewProps} />
  }

  return (
    <div className="frame">
      <div className="paper">
        {loggedIn ? (
          <>
            <div className="screen" key={settingsOpen ? 'settings' : nav.seq} inert={editOpen}>{screen}</div>
            {!settingsOpen && (
              <div className="dock" inert={editOpen}>
                <BottomNav view={nav.view} onChange={(view) => goTo(view)} />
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
