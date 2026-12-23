import { useEffect, useState } from "react"
import { apiFetch } from "../api"

function TaskList() {
    const [tasks, setTasks] = useState([])
    const [error, setError] = useState("")
    useEffect(() => {
        const load = async () => {
            try {
                const data = await apiFetch("/api/v1/tasks")
                setTasks(data)        
            } catch(err) {
                setError(err.message)
            }
        }
        load()
    }, [])

    return (
        <section>
            <h2>할 일 {tasks.length}개</h2>
            {error && <p>{error}</p>}
            <ul>
                {tasks.map((task) => <li key={task.id}>{task.title}</li>)}
            </ul>
        </section>
    )
}

export default TaskList