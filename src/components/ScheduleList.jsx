import { useState, useEffect } from "react"
import { apiFetch } from "../api"

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"]

// "12월 31일 목 오전 9시", 분이 있으면 "오전 9시 30분", 올해가 아니면 앞에 연도를 붙인다
function formatStart(startAt) {
    const d = new Date(startAt)
    const hour = d.getHours()
    const minute = d.getMinutes()
    const year = d.getFullYear() === new Date().getFullYear() ? "" : `${d.getFullYear()}년 `
    const ampm = hour < 12 ? "오전" : "오후"
    const hour12 = hour % 12 === 0 ? 12 : hour % 12
    const time = minute === 0 ? `${hour12}시` : `${hour12}시 ${minute}분`
    return `${year}${d.getMonth() + 1}월 ${d.getDate()}일 ${WEEKDAYS[d.getDay()]} ${ampm} ${time}`
}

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
        <section className="section">
            <h2 className="section__title">일정</h2>
            {loading && <p className="hint">불러오는 중...</p>}
            {error && <p className="error">{error}</p>}
            {!loading && !error && schedules.length === 0 && <p className="hint">아직 일정이 없습니다.</p>}
            <ul className="list">
                {schedules.map((schedule) => (
                    <li key={schedule.id} className="card card--schedule">
                        <span className="card__meta">{formatStart(schedule.start_at)}</span>
                        <span className="card__title">{schedule.title}</span>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default ScheduleList