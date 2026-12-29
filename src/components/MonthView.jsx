import { loadDueTasks, loadSchedules } from "../load"
import { useTaskToggle } from "../useTaskToggle"
import { useViewData } from "../useViewData"
import { monthCells, monthSummary, parseMonthText, shiftMonth } from "../month"
import { addDays, monthPhrase, toDateText } from "../week"
import ViewHeader from "./ViewHeader"
import MonthCalendar from "./MonthCalendar"
import MonthDayList from "./MonthDayList"

// 달력에 보이는 첫 날부터 마지막 날까지
async function loadMonth(month) {
    const cells = monthCells(month)
    const first = cells[0]
    const last = cells[cells.length - 1]
    const [schedules, tasks] = await Promise.all([
        loadSchedules(first, addDays(last, 1)),
        loadDueTasks(toDateText(first), toDateText(last)),
    ])
    return { schedules, tasks }
}

// 보고 있는 달(month)과 고른 날(selected, 없으면 null)은 밖에서 받는다.
// onChange에는 바뀐 것만 준다. calendarOnly면(펼친 화면의 왼쪽) 고른 날 목록 없이 달력만 보인다
// markedWeek는 달력에 표시할 주에 든 날
function MonthView({ month, selected, markedWeek, onChange, calendarOnly, refreshKey, onChanged, onOpenSettings, onEdit, onLoaded }) {
    const { data, error, setData } = useViewData(loadMonth, month, refreshKey, onLoaded)
    const { busyIds, taskError, toggleTask, clearTaskError } = useTaskToggle(setData, onChanged)

    const today = new Date()
    const todayText = toDateText(today)
    const thisMonth = todayText.slice(0, 7)
    const first = parseMonthText(month)
    // 다른 달에서 부른 내용은 이 달력에 쓰지 않는다
    const loaded = data?.key === month ? data : null

    // 이번 달은 오늘을, 다른 달은 아무것도 고르지 않은 상태로 연다
    const moveTo = (next) => {
        onChange({ month: next, selected: next === thisMonth ? todayText : null })
        clearTaskError()
    }

    const select = (date) => {
        onChange({ selected: date })
        clearTaskError()
    }

    return (
        <>
            <ViewHeader
                name={`${first.getFullYear()}년 ${first.getMonth() + 1}월`}
                arrows={{
                    prevLabel: "이전 달",
                    nextLabel: "다음 달",
                    onPrev: () => moveTo(shiftMonth(month, -1)),
                    onNext: () => moveTo(shiftMonth(month, 1)),
                }}
                onToday={month === thisMonth ? undefined : () => moveTo(thisMonth)}
                title={monthPhrase(first)}
                summary={loaded ? monthSummary(month, loaded.schedules, today) : ""}
                stampMonth={first.getMonth() + 1}
                postmarkDate={month === thisMonth ? today : null}
                onOpenSettings={onOpenSettings}
            />
            {error && <p className="error section" role="alert">{error}</p>}
            <MonthCalendar
                month={month}
                today={today}
                selected={selected}
                markedWeek={markedWeek}
                pillCount={calendarOnly ? 2 : 1}
                schedules={loaded?.schedules ?? []}
                tasks={loaded?.tasks ?? []}
                onSelect={select}
            />
            {!loaded && !error && <p className="hint section">불러오는 중...</p>}
            {!calendarOnly && loaded && selected && (
                <MonthDayList
                    date={selected}
                    month={month}
                    today={today}
                    schedules={loaded.schedules}
                    tasks={loaded.tasks}
                    busyIds={busyIds}
                    error={taskError}
                    onToggle={toggleTask}
                    onEdit={onEdit}
                />
            )}
        </>
    )
}

export default MonthView
