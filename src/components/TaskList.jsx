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
        <section>
            <h2>할 일</h2>
            {loading && <p>불러오는 중...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && tasks.length === 0 && <p>아직 할 일이 없습니다.</p>}
            <ul>
                {tasks.map((task) => <li key={task.id}>{task.title}{task.due_date && <span>(마감 {task.due_date})</span>}</li>)}
            </ul>
        </section>
    )
}

export default TaskList