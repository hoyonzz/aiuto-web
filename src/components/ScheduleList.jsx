import { useState, useEffect } from "react"
import { apiFetch } from "../api"

function ScheduleList( {refreshKey} ) {
    const [schedules, setSchedules] = useState([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const load = async () => {
            try {
                const data = await apiFetch("/api/v1/schedules")
                setSchedules(data)
                setError("")
            } catch(err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [refreshKey])

    return (
        <section>
            <h2>다가오는 일정</h2>
            {loading && <p>불러오는 중...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && schedules.length === 0 && <p>아직 일정이 없습니다.</p>}
            <ul>
                {schedules.map((schedule) => <li key={schedule.id}>{schedule.title} - {new Date(schedule.start_at).toLocaleString("ko-KR")}</li>)}
            </ul>
        </section>
    )
}

export default ScheduleList