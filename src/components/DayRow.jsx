import { WEEKDAYS, addDays, isHoliday, toDateText } from "../week"
import { monthDayName } from "../day"

// 일요일부터 토요일까지의 요일 줄. 누르면 그날의 일간이 열린다
function DayRow({ weekStart, today, onOpenDay }) {
    const todayText = toDateText(today)
    const days = WEEKDAYS.map((weekday, i) => ({ weekday, date: addDays(weekStart, i) }))

    return (
        <ul className="days">
            {days.map(({ weekday, date }) => (
                <li key={weekday}>
                    <button
                        type="button"
                        className={isHoliday(date) ? "days__day days__day--holiday" : "days__day"}
                        aria-label={monthDayName(date)}
                        aria-current={toDateText(date) === todayText ? "date" : undefined}
                        onClick={() => onOpenDay(toDateText(date))}
                    >
                        <span className="days__weekday">{weekday}</span>
                        <span className="days__number">{date.getDate()}</span>
                    </button>
                </li>
            ))}
        </ul>
    )
}

export default DayRow
