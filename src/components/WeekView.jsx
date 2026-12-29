import { apiFetch } from "../api"
import { isInRange, loadAll, loadDueTasks, loadSchedules } from "../load"
import { useTaskToggle } from "../useTaskToggle"
import { useViewData } from "../useViewData"
import { addDays, countLine, isSameWeek, parseDateText, startOfWeek, toDateText, weekName, weekTitle } from "../week"
import ViewHeader from "./ViewHeader"
import DayRow from "./DayRow"
import ScheduleList from "./ScheduleList"
import TaskList from "./TaskList"
import MemoList from "./MemoList"

const MEMO_COUNT = 3

// 이번 주는 마감이 이번 주인 일, 마감이 없거나 지났는데 안 끝난 일,
// 그리고 그중 이번 주에 끝낸 일(바로 사라지면 되돌릴 수 없어서)을 보여 준다
async function loadTasks(from, to) {
    const todayText = toDateText(new Date())
    if (todayText < from || todayText > to) return loadDueTasks(from, to)
    const tasks = await loadAll("/api/v1/tasks")
    return tasks.filter((task) => {
        const due = task.due_date
        if (due && due >= from && due <= to) return true
        if (due && due >= todayText) return false
        return task.status !== "DONE" || isInRange(task.updated_at, from, to)
    })
}

async function loadWeek(weekText) {
    const weekStart = parseDateText(weekText)
    const lastText = toDateText(addDays(weekStart, 6))
    const [schedules, tasks, memos] = await Promise.all([
        loadSchedules(weekStart, addDays(weekStart, 7)),
        loadTasks(weekText, lastText),
        apiFetch("/api/v1/memos?limit=100"),
    ])
    const weekMemos = memos.filter((memo) => isInRange(memo.created_at, weekText, lastText))
    return { schedules, tasks, memos: weekMemos.slice(0, MEMO_COUNT) }
}

// date는 보는 주에 든 날("YYYY-MM-DD")
function WeekView({ date, onChangeDate, refreshKey, onChanged, onOpenDay, onOpenSettings, onEdit, onLoaded }) {
    const today = new Date()
    const weekStart = startOfWeek(parseDateText(date))
    const weekText = toDateText(weekStart)

    const { data, error, setData } = useViewData(loadWeek, weekText, refreshKey, onLoaded)
    const { busyIds, taskError, toggleTask, clearTaskError } = useTaskToggle(setData, onChanged)

    const moveTo = (next) => {
        onChangeDate(toDateText(next))
        clearTaskError()
    }

    // 새로 부르는 동안에는 앞 내용을 그대로 두므로, 제목과 개수는 불러온 주를 기준으로 한다
    const title = data ? weekTitle(parseDateText(data.key), data.schedules, data.tasks) : ""
    const summary = data ? countLine(data.schedules, data.tasks) : ""

    return (
        <>
            <ViewHeader
                name={weekName(weekStart, today)}
                arrows={{ prevLabel: "이전 주", nextLabel: "다음 주", onPrev: () => moveTo(addDays(weekStart, -7)), onNext: () => moveTo(addDays(weekStart, 7)) }}
                onToday={isSameWeek(weekStart, today) ? undefined : () => moveTo(today)}
                title={title}
                summary={summary}
                stampMonth={weekStart.getMonth() + 1}
                postmarkDate={isSameWeek(weekStart, today) ? today : null}
                onOpenSettings={onOpenSettings}
            />
            <DayRow weekStart={weekStart} today={today} onOpenDay={onOpenDay} />
            {error && <p className="error section" role="alert">{error}</p>}
            {!data && !error && <p className="hint section">불러오는 중...</p>}
            {data && (
                <>
                    <ScheduleList schedules={data.schedules} showWeekday onEdit={onEdit} />
                    <TaskList tasks={data.tasks} today={today} busyIds={busyIds} error={taskError} onToggle={toggleTask} onEdit={onEdit} />
                    <MemoList memos={data.memos} onEdit={onEdit} />
                </>
            )}
        </>
    )
}

export default WeekView
