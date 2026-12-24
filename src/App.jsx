import { useState } from 'react'
import './App.css'
import { getToken, clearToken } from './api'
import LoginForm from './components/LoginForm'
import TaskList from './components/TaskList'
import ScheduleList from './components/ScheduleList'
import AiInput from './components/AiInput'

function App() {
  const [loggedIn, setLoggedIn] = useState(getToken() !== null)
  const [refreshKey, setRefreshKey] = useState(0)
  
  const handleLogout = () => {
    clearToken()
    setLoggedIn(false)
  }

  return (
    <main>
      <h1>Aiuto</h1>
      <p>한 줄로 적으면 AI가 할 일·일정·메모로 정리해 줍니다.</p>
      {loggedIn ? (
        <>
          <button type='button' onClick={handleLogout}>로그아웃</button>
          <AiInput onDone={() => setRefreshKey(refreshKey +1)} />
          <TaskList refreshKey={refreshKey} />
          <ScheduleList refreshKey={refreshKey} />
        </>
      ) : (
      <LoginForm onLogin={() => setLoggedIn(true)} />
    )}
    </main>
  )
}

export default App