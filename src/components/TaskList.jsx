import { useEffect, useState } from "react"
import { apiFetch } from "../api"

function TaskList() {
    const [tasks, setTasks] = useState([])
    useEffect(() => {
        const load = async () => {
            const data = await apiFetch("/api/v1/tasks")
            setTasks(data)
            
        }
        load()
    }, [])

    return <p>할 일 {tasks.length}개</p>
}

export default TaskList