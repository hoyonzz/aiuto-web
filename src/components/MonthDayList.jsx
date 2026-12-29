import { dayItems } from "../month"
import { monthDayName } from "../day"
import { WEEKDAYS, parseDateText } from "../week"
import ScheduleCard from "./ScheduleCard"
import TaskCard from "./TaskCard"

// 달력에서 고른 날의 일정과 할 일. 흐린 앞뒤 달의 날이면 제목에 달도 쓴다
function MonthDayList({ date, month, today, schedules, tasks, busyIds, error, onToggle, onEdit }) {
    const day = parseDateText(date)
    const title = date.startsWith(month) ? `${day.getDate()}일 ${WEEKDAYS[day.getDay()]}요일` : monthDayName(day)
    const items = dayItems(date, schedules, tasks)

    return (
        <section className="month-day">
            <h2 className="section__title">{title}</h2>
            {error && <p className="error" role="alert">{error}</p>}
            {items.schedules.length === 0 && items.tasks.length === 0 && (
                <p className="card card--empty">적어 둔 일이 없는 날이에요</p>
            )}
            <ul className="list">
                {items.schedules.map((schedule) => (
                    <ScheduleCard key={schedule.id} schedule={schedule} onEdit={onEdit} />
                ))}
                {items.tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        today={today}
                        busy={busyIds.includes(task.id)}
                        onToggle={onToggle}
                        onEdit={onEdit}
                    />
                ))}
            </ul>
        </section>
    )
}

export default MonthDayList
