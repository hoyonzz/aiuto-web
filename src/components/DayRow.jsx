import { WEEKDAYS, addDays, isHoliday, toDateText } from "../week"

// 일요일부터 토요일까지의 요일 줄. 아직 누르는 곳이 아니다
function DayRow({ weekStart, today }) {
    const todayText = toDateText(today)
    const days = WEEKDAYS.map((weekday, i) => ({ weekday, date: addDays(weekStart, i) }))

    return (
        <ul className="days">
            {days.map(({ weekday, date }) => (
                <li
                    key={weekday}
                    className={isHoliday(date) ? "days__day days__day--holiday" : "days__day"}
                    aria-current={toDateText(date) === todayText ? "date" : undefined}
                >
                    <span className="days__weekday">{weekday}</span>
                    <span className="days__number">{date.getDate()}</span>
                </li>
            ))}
        </ul>
    )
}

export default DayRow
