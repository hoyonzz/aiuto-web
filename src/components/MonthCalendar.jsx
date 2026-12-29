import { cellLabel, dayItems, monthCells } from "../month"
import { WEEKDAYS, isHoliday, toDateText } from "../week"

// 날짜 아래 알약: 첫 일정, 없으면 첫 할 일. 둘 이상이면 나머지 개수
function pill({ schedules, tasks }) {
    const first = schedules[0] ?? tasks[0]
    if (!first) return null
    const rest = schedules.length + tasks.length - 1
    const kind = schedules[0] ? "schedule" : first.status === "DONE" ? "task month-pill--done" : "task"

    return (
        <>
            <span className={`month-pill month-pill--${kind}`}>{first.title}</span>
            {rest > 0 && <span className="month-more">+{rest}</span>}
        </>
    )
}

function MonthCalendar({ month, today, selected, schedules, tasks, onSelect }) {
    const todayText = toDateText(today)

    return (
        <div className="month">
            <div className="month-weekdays" aria-hidden="true">
                {WEEKDAYS.map((weekday) => (
                    <span key={weekday}>{weekday}</span>
                ))}
            </div>
            <div className="month-grid">
                {monthCells(month).map((date) => {
                    const dateText = toDateText(date)
                    const items = dayItems(dateText, schedules, tasks)
                    const classes = ["month-cell"]
                    if (isHoliday(date)) classes.push("month-cell--holiday")
                    if (!dateText.startsWith(month)) classes.push("month-cell--outside")
                    return (
                        <button
                            key={dateText}
                            type="button"
                            className={classes.join(" ")}
                            aria-label={cellLabel(date, items)}
                            aria-current={dateText === todayText ? "date" : undefined}
                            aria-pressed={dateText === selected}
                            onClick={() => onSelect(dateText)}
                        >
                            <span className="month-cell__number">{date.getDate()}</span>
                            {pill(items)}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default MonthCalendar
