import { useState } from 'react'
import './App.css'
import { getToken } from './api'
import LoginForm from './components/LoginForm'
import TaskList from './components/TaskList'
import ScheduleList from './components/ScheduleList'
import AiInput from './components/AiInput'

function App() {
  const [loggedIn, setLoggedIn] = useState(getToken() !== null)

  return (
    <main>
      <h1>Aiuto</h1>
      <p>한 줄로 적으면 AI가 할 일·일정·메모로 정리해 줍니다.</p>
      {loggedIn ? (
        <>
          <AiInput />
          <TaskList />
          <ScheduleList />
        </>
      ) : (
      <LoginForm onLogin={() => setLoggedIn(true)} />
    )}
    </main>
  )
}

export default App