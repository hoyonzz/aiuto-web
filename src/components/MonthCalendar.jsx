import { cellLabel, dayItems, monthCells } from "../month"
import { WEEKDAYS, isHoliday, isSameWeek, parseDateText, toDateText } from "../week"

// 날짜 아래 알약: 일정 먼저, 그다음 할 일을 count개까지. 남으면 나머지 개수
function pills({ schedules, tasks }, count) {
    const items = [
        ...schedules.map((item) => ({ item, kind: "schedule" })),
        ...tasks.map((item) => ({ item, kind: item.status === "DONE" ? "task month-pill--done" : "task" })),
    ]
    const rest = items.length - count

    return (
        <>
            {items.slice(0, count).map(({ item, kind }) => (
                <span key={`${kind}:${item.id}`} className={`month-pill month-pill--${kind}`}>{item.title}</span>
            ))}
            {rest > 0 && <span className="month-more">+{rest}</span>}
        </>
    )
}

function MonthCalendar({ month, today, selected, markedWeek, pillCount, schedules, tasks, onSelect }) {
    const todayText = toDateText(today)
    const marked = markedWeek ? parseDateText(markedWeek) : null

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
                    if (marked && isSameWeek(date, marked)) classes.push("month-cell--week")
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
                            {pills(items, pillCount)}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default MonthCalendar
