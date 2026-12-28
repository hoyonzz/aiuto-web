import { useState } from 'react'
import './App.css'
import { getToken, clearToken } from './api'
import LoginScreen from './components/LoginScreen'
import WeekView from './components/WeekView'
import ComingSoon from './components/ComingSoon'
import SettingsScreen from './components/SettingsScreen'
import BottomNav from './components/BottomNav'
import WriteButton from './components/WriteButton'
import WriteSheet from './components/WriteSheet'

function App() {
  const [loggedIn, setLoggedIn] = useState(getToken() !== null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [view, setView] = useState('week')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [writeOpen, setWriteOpen] = useState(false)

  const handleLogout = () => {
    clearToken()
    setLoggedIn(false)
    setSettingsOpen(false)
    setWriteOpen(false)
  }

  let screen
  if (settingsOpen) {
    screen = <SettingsScreen onClose={() => setSettingsOpen(false)} onLogout={handleLogout} />
  } else if (view === 'week') {
    screen = <WeekView refreshKey={refreshKey} onOpenSettings={() => setSettingsOpen(true)} />
  } else {
    screen = <ComingSoon />
  }

  return (
    <div className="frame">
      <div className="paper">
        {loggedIn ? (
          <>
            <div className="screen">{screen}</div>
            {!settingsOpen && (
              <div className="dock">
                <BottomNav view={view} onChange={setView} />
                <WriteButton onClick={() => setWriteOpen(true)} />
              </div>
            )}
            <WriteSheet
              open={writeOpen}
              onClose={() => setWriteOpen(false)}
              onDone={() => setRefreshKey(refreshKey + 1)}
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
