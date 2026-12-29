import { useEffect, useRef } from "react"
import { isInRange, loadAll, loadDueTasks, loadSchedules } from "../load"
import { useTaskToggle } from "../useTaskToggle"
import { useViewData } from "../useViewData"
import { dayName, daySummary, otherDayTitle, todayTitle } from "../day"
import { addDays, parseDateText, toDateText } from "../week"
import ViewHeader from "./ViewHeader"
import ScheduleList from "./ScheduleList"
import TaskList from "./TaskList"

// 오늘은 마감이 오늘인 일, 마감이 없거나 지났는데 안 끝난 일,
// 그리고 그중 오늘 끝낸 일을 보여 준다. 다른 날은 마감이 그날인 일만
async function loadTasks(dateText) {
    const todayText = toDateText(new Date())
    if (dateText !== todayText) return loadDueTasks(dateText, dateText)
    const tasks = await loadAll("/api/v1/tasks")
    return tasks.filter((task) => {
        const due = task.due_date
        if (due === todayText) return true
        if (due && due > todayText) return false
        return task.status !== "DONE" || isInRange(task.updated_at, todayText, todayText)
    })
}

async function loadDay(dateText) {
    const day = parseDateText(dateText)
    const [schedules, tasks] = await Promise.all([loadSchedules(day, addDays(day, 1)), loadTasks(dateText)])
    return { schedules, tasks }
}

// date는 보는 날("YYYY-MM-DD"). focusName이면 열릴 때 날짜 머리말에 초점을 둔다
function DayView({ date, onChangeDate, focusName, refreshKey, onChanged, onOpenSettings, onEdit, onLoaded }) {
    const nameRef = useRef(null)
    const focusOnOpen = useRef(focusName)
    useEffect(() => {
        if (focusOnOpen.current) nameRef.current.focus()
    }, [])

    const { data, error, setData } = useViewData(loadDay, date, refreshKey, onLoaded)
    const { busyIds, taskError, toggleTask, clearTaskError } = useTaskToggle(setData, onChanged)

    const today = new Date()
    const todayText = toDateText(today)
    const day = parseDateText(date)

    const moveTo = (next) => {
        onChangeDate(next)
        clearTaskError()
    }

    // 새로 부르는 동안에는 앞 내용을 그대로 두므로, 제목과 구역은 불러온 날을 기준으로 한다
    const loadedToday = data?.key === todayText
    const tasks = data ? data.tasks.filter((task) => !loadedToday || task.due_date) : []
    const someday = data && loadedToday ? data.tasks.filter((task) => !task.due_date) : []

    let title = ""
    let summary = ""
    if (data) {
        title = loadedToday ? todayTitle(data.schedules, tasks, someday) : otherDayTitle(data.schedules, tasks)
        summary = daySummary(data.schedules, tasks, someday)
    }

    return (
        <>
            <ViewHeader
                name={dayName(day, today)}
                nameRef={nameRef}
                arrows={{
                    prevLabel: "이전 날",
                    nextLabel: "다음 날",
                    onPrev: () => moveTo(toDateText(addDays(day, -1))),
                    onNext: () => moveTo(toDateText(addDays(day, 1))),
                }}
                onToday={date === todayText ? undefined : () => moveTo(todayText)}
                title={title}
                summary={summary}
                stampMonth={day.getMonth() + 1}
                postmarkDate={date === todayText ? today : null}
                onOpenSettings={onOpenSettings}
            />
            <div className="day-body">
                {error && <p className="error section" role="alert">{error}</p>}
                {!data && !error && <p className="hint section">불러오는 중...</p>}
                {data && (
                    <>
                        <ScheduleList schedules={data.schedules} onEdit={onEdit} />
                        <TaskList tasks={tasks} today={today} busyIds={busyIds} error={taskError} onToggle={toggleTask} onEdit={onEdit} />
                        {someday.length > 0 && (
                            <TaskList title="시간이 나면" tasks={someday} today={today} busyIds={busyIds} noDueLabel="언제든" onToggle={toggleTask} onEdit={onEdit} />
                        )}
                    </>
                )}
            </div>
        </>
    )
}

export default DayView
