import { useEffect, useState } from "react"
import { apiFetch } from "../api"

function TaskList( {refreshKey }) {
    const [tasks, setTasks] = useState([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const load = async () => {
            try {
                const data = await apiFetch("/api/v1/tasks")
                setTasks(data)
                setError("")        
            } catch(err) {
                setError(err.message)
            } finally{
                setLoading(false)
            }
        }
        load()
    }, [refreshKey])

    return (
        <section className="section">
            <h2 className="section__title">할 일</h2>
            {loading && <p className="hint">불러오는 중...</p>}
            {error && <p className="error">{error}</p>}
            {!loading && !error && tasks.length === 0 && <p className="hint">아직 할 일이 없습니다.</p>}
            <ul className="list">
                {tasks.map((task) => (
                    <li key={task.id} className="card card--task">
                        <span className="card__title">{task.title}</span>
                        {task.due_date && <span className="card__meta">마감 {task.due_date}</span>}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default TaskList