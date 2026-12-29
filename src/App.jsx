import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import './App.css'
import './diary.css'
import { getToken, clearToken } from './api'
import LoginScreen from './components/LoginScreen'
import { toDateText } from './week'
import { monthCells } from './month'
import { useMediaQuery } from './useMediaQuery'
import { prefersStill, useCover } from './useCover'
import WeekView from './components/WeekView'
import DayView from './components/DayView'
import MemoView from './components/MemoView'
import MonthView from './components/MonthView'
import SettingsScreen from './components/SettingsScreen'
import BottomNav from './components/BottomNav'
import WriteButton from './components/WriteButton'
import WriteSheet from './components/WriteSheet'
import EditSheet from './components/EditSheet'
import BookFrame from './components/BookFrame'
import SideTabs from './components/SideTabs'
import Lining from './components/Lining'
import ClosedCover from './components/ClosedCover'

// 메뉴를 누르면 언제나 오늘(또는 고른 날)부터 보여 준다
function startAt(view, day = toDateText(new Date())) {
  return { view, day, month: day.slice(0, 7), selected: day }
}

// 달력에 그 날이 보이면 달을 그대로 두고, 안 보이면 그 날의 달로 넘긴다
function monthShowing(month, day) {
  return monthCells(month).some((date) => toDateText(date) === day) ? month : day.slice(0, 7)
}

// 왼쪽 달력은 고치기를 마친 초점을 돌려받지 않는다
const ignoreLoaded = () => {}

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

  // 넓은 화면은 다이어리다. 로그인하면 펼친다: 왼쪽은 달력, 오른쪽은 고른 메뉴
  const wide = useMediaQuery('(min-width: 1024px)')
  const spread = wide && loggedIn
  const [cover, finishCover] = useCover(wide, loggedIn)
  // 로그인한 뒤에 첫 장이 넘어가는 중인지
  const [turning, setTurning] = useState(false)
  if (turning && !wide) setTurning(false)
  const firstPage = !loggedIn || turning

  // 펼친 화면에는 월간 메뉴가 없다. 월간을 보다가 넓히면 고른 날(없으면 오늘)의 일간을 보인다
  if (spread && nav.view === 'month') {
    setNav((prev) => ({ ...startAt('day', prev.selected ?? undefined), seq: prev.seq + 1, focusName: false }))
  }

  const goTo = (view, day, focusName = false) => {
    setNav((prev) => {
      const next = { ...startAt(view, day), seq: prev.seq + 1, focusName }
      // 펼친 화면의 달력은 되도록 보던 달에 둔다. 주간은 그 주가 보여야 한다
      if (spread && view === 'week') next.month = monthShowing(prev.month, next.day)
      if (spread && view === 'memo') next.month = prev.month
      return next
    })
  }

  // 탭과 달력은 설정을 연 채로도 누를 수 있다
  const openView = (view, day) => {
    setSettingsOpen(false)
    goTo(view, day)
  }

  const closeSettings = () => {
    setSettingsOpen(false)
    // 펼친 화면에서는 보던 날로 돌아간다
    if (spread) setNav((prev) => ({ ...prev, focusName: false }))
    else goTo(nav.view)
  }

  // 왼쪽 달력: 달을 넘기면 달력만 바뀌고, 날을 누르면 오른쪽에 그날의 일간
  const changeCalendar = ({ month, selected }) => {
    if (month) setNav((prev) => ({ ...prev, month }))
    else openView('day', selected)
  }

  // 일정·할 일·메모가 바뀌면 보이는 화면을 모두 다시 부른다
  const refresh = () => setRefreshKey((key) => key + 1)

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
    // 펼친 화면은 버튼의 inert가 풀린 다음에야 초점을 받는다
    flushSync(() => setWriteOpen(false))
    writeButtonRef.current?.focus()
  }

  const handleLogin = () => {
    if (wide && !prefersStill()) setTurning(true)
    setLoggedIn(true)
  }

  const handleLogout = () => {
    clearToken()
    setLoggedIn(false)
    setSettingsOpen(false)
    setWriteOpen(false)
    setEditOpen(false)
  }

  // 펼친 화면은 시트가 열려 있는 동안 두 쪽 모두 누를 수 없다
  const blocked = editOpen || (spread && writeOpen)

  // 네 화면에 똑같이 주는 것
  const viewProps = {
    refreshKey,
    onChanged: refresh,
    onOpenSettings: () => setSettingsOpen(true),
    onEdit: openEdit,
    onLoaded: handleLoaded,
  }

  let screen
  if (settingsOpen) {
    screen = <SettingsScreen onClose={closeSettings} onLogout={handleLogout} />
  } else if (nav.view === 'week') {
    screen = (
      <WeekView
        {...viewProps}
        date={nav.day}
        onChangeDate={(day) => setNav((prev) => ({ ...prev, day, selected: day, month: monthShowing(prev.month, day) }))}
        onOpenDay={(day) => goTo('day', day, true)}
      />
    )
  } else if (nav.view === 'day') {
    screen = (
      <DayView
        {...viewProps}
        date={nav.day}
        // 달력의 고른 날과 달도 따라간다
        onChangeDate={(day) => setNav((prev) => ({ ...prev, day, selected: day, month: day.slice(0, 7) }))}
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

  const bookClass = ['book']
  if (wide && firstPage) bookClass.push(turning ? 'book--turning' : 'book--first')
  if (cover) bookClass.push('book--covered', `book--${cover}`)

  return (
    <div className={wide ? 'frame frame--book' : 'frame'}>
      {/* 좁은 화면과 넓은 화면이 같은 트리를 써서, 창 크기를 바꿔도 적던 글이 남는다 */}
      <div className={bookClass.join(' ')}>
        {wide && <BookFrame />}
        <div className="paper">
          {loggedIn && (
            <>
              {spread && (
                <div className="calendar-page" inert={blocked}>
                  <MonthView
                    calendarOnly
                    month={nav.month}
                    selected={!settingsOpen && nav.view === 'day' ? nav.day : null}
                    markedWeek={!settingsOpen && nav.view === 'week' ? nav.day : null}
                    onChange={changeCalendar}
                    refreshKey={refreshKey}
                    onChanged={refresh}
                    onLoaded={ignoreLoaded}
                  />
                </div>
              )}
              <div className="screen" key={settingsOpen ? 'settings' : nav.seq} inert={blocked}>{screen}</div>
              {!settingsOpen && (
                <div className="dock" inert={blocked}>
                  {!spread && <BottomNav view={nav.view} onChange={(view) => goTo(view)} />}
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
                onDone={refresh}
              />
              <EditSheet
                open={editOpen}
                target={editTarget}
                onClose={() => setEditOpen(false)}
                onSaved={handleSaved}
                onFailed={refresh}
              />
            </>
          )}
          {wide && firstPage && <Lining />}
          {turning && <div className="turn-back" aria-hidden="true" />}
          {/* 넘어가는 동안에도 같은 첫 장이 그대로 남아 있다 */}
          {firstPage && (
            <LoginScreen
              onLogin={handleLogin}
              turning={turning}
              inert={turning || cover !== null}
              onTurned={() => setTurning(false)}
            />
          )}
        </div>
        {spread && (
          <SideTabs
            view={settingsOpen ? 'settings' : nav.view}
            onChange={(view) => openView(view)}
            onOpenSettings={() => setSettingsOpen(true)}
            inert={blocked}
          />
        )}
        {cover && <ClosedCover onOpened={finishCover} />}
      </div>
    </div>
  )
}

export default App
