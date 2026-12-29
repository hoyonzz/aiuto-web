import { WEEKDAYS, formatTime } from "../week"

// "목 오전 9시"
function formatStart(startAt) {
    const start = new Date(startAt)
    return `${WEEKDAYS[start.getDay()]} ${formatTime(start)}`
}

function ScheduleList({ schedules }) {
    return (
        <section className="section">
            <h2 className="section__title">일정</h2>
            {schedules.length === 0 && <p className="card card--empty">약속을 적으면 여기 모여요</p>}
            <ul className="list">
                {schedules.map((schedule) => (
                    <li key={schedule.id} className="card card--schedule">
                        <span className="card__when">{formatStart(schedule.start_at)}</span>
                        <span className="card__title">{schedule.title}</span>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default ScheduleList
