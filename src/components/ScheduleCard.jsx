import { itemKey } from "../edit"
import { WEEKDAYS, formatTime } from "../week"

// showWeekday면 "목 오전 9시", 아니면 "오전 9시"
function ScheduleCard({ schedule, showWeekday, onEdit }) {
    const start = new Date(schedule.start_at)
    const weekday = showWeekday ? `${WEEKDAYS[start.getDay()]} ` : ""

    return (
        <li>
            <button
                type="button"
                className="card card--schedule card--button"
                aria-haspopup="dialog"
                data-card={itemKey("schedule", schedule.id)}
                onClick={(e) => onEdit("schedule", schedule, e.currentTarget)}
            >
                <span className="card__when">{weekday + formatTime(start)}</span>
                <span className="card__title">{schedule.title}</span>
            </button>
        </li>
    )
}

export default ScheduleCard
