import { useEffect, useRef, useState } from "react"
import { apiFetch } from "../api"
import { errorText } from "../errorText"
import { addDays, countLine, parseDateText, startOfWeek, toDateText, weekTitle } from "../week"
import WeekHeader from "./WeekHeader"
import DayRow from "./DayRow"
import ScheduleList from "./ScheduleList"
import TaskList from "./TaskList"
import MemoList from "./MemoList"

const PAGE_SIZE = 100
const MEMO_COUNT = 3

// 서버가 준 시각이 현지 날짜로 그 주에 드는지
function isInWeek(isoText, from, to) {
    const date = toDateText(new Date(isoText))
    return date >= from && date <= to
}

function loadSchedules(weekStart) {
    const params = new URLSearchParams({
        start_from: weekStart.toISOString(),
        start_to: addDays(weekStart, 7).toISOString(),
        limit: PAGE_SIZE,
    })
    return apiFetch(`/api/v1/schedules?${params}`)
}

async function loadAllTasks() {
    const tasks = []
    let page
    do {
        page = await apiFetch(`/api/v1/tasks?limit=${PAGE_SIZE}&offset=${tasks.length}`)
        tasks.push(...page)
    } while (page.length === PAGE_SIZE)
    return tasks
}

// 이번 주는 마감이 이번 주인 일, 마감이 없거나 지났는데 안 끝난 일,
// 그리고 그중 이번 주에 끝낸 일(바로 사라지면 되돌릴 수 없어서)을 보여 준다
async function loadTasks(from, to) {
    const todayText = toDateText(new Date())
    if (todayText < from || todayText > to) {
        return apiFetch(`/api/v1/tasks?due_from=${from}&due_to=${to}&limit=${PAGE_SIZE}`)
    }
    const tasks = await loadAllTasks()
    return tasks.filter((task) => {
        const due = task.due_date
        if (due && due >= from && due <= to) return true
        if (due && due >= todayText) return false
        return task.status !== "DONE" || isInWeek(task.updated_at, from, to)
    })
}

async function loadWeek(weekText) {
    const weekStart = parseDateText(weekText)
    const lastText = toDateText(addDays(weekStart, 6))
    const [schedules, tasks, memos] = await Promise.all([
        loadSchedules(weekStart),
        loadTasks(weekText, lastText),
        apiFetch(`/api/v1/memos?limit=${PAGE_SIZE}`),
    ])
    const weekMemos = memos.filter((memo) => isInWeek(memo.created_at, weekText, lastText))
    return { weekText, schedules, tasks, memos: weekMemos.slice(0, MEMO_COUNT) }
}

function WeekView({ refreshKey, onOpenSettings, onEdit, onLoaded }) {
    const [offset, setOffset] = useState(0)
    const [data, setData] = useState(null)
    const [error, setError] = useState("")
    const [taskError, setTaskError] = useState("")
    const [busyIds, setBusyIds] = useState([])
    const [reloadKey, setReloadKey] = useState(0)

    const today = new Date()
    const weekStart = addDays(startOfWeek(today), offset * 7)
    const weekText = toDateText(weekStart)

    // 화면에 반영된 뒤에 알려서, 고치기를 마친 초점을 돌려줄 수 있게 한다
    const onLoadedRef = useRef(onLoaded)
    useEffect(() => {
        onLoadedRef.current = onLoaded
    })
    useEffect(() => {
        if (data) onLoadedRef.current(data.refreshKey)
    }, [data])

    useEffect(() => {
        // 주를 빠르게 넘기면 늦게 온 응답은 버린다
        let stale = false
        const load = async () => {
            try {
                const loaded = await loadWeek(weekText)
                if (stale) return
                setData({ ...loaded, refreshKey })
                setError("")
            } catch (err) {
                if (stale) return
                // 다른 주의 내용을 이 주의 것처럼 남겨 두지 않는다
                setData((prev) => (prev?.weekText === weekText ? prev : null))
                setError(errorText(err))
                onLoadedRef.current(refreshKey)
            }
        }
        load()
        return () => {
            stale = true
        }
    }, [weekText, refreshKey, reloadKey])

    const moveTo = (next) => {
        setOffset(next)
        setTaskError("")
    }

    const toggleTask = async (task) => {
        // 처리 중인 것은 다시 누를 수 없다. disabled를 쓰면 키보드 초점이 사라진다
        if (busyIds.includes(task.id)) return
        setTaskError("")
        setBusyIds((ids) => [...ids, task.id])
        try {
            const saved =
                task.status === "DONE"
                    ? await apiFetch(`/api/v1/tasks/${task.id}`, {
                          method: "PATCH",
                          body: JSON.stringify({ status: "TODO" }),
                      })
                    : await apiFetch(`/api/v1/tasks/${task.id}/complete`, { method: "PATCH" })
            setData((prev) => prev && { ...prev, tasks: prev.tasks.map((t) => (t.id === saved.id ? saved : t)) })
            setReloadKey((key) => key + 1)
        } catch (err) {
            setTaskError(errorText(err))
        } finally {
            setBusyIds((ids) => ids.filter((id) => id !== task.id))
        }
    }

    // 새로 부르는 동안에는 앞 내용을 그대로 두므로, 제목과 개수는 불러온 주를 기준으로 한다
    const title = data ? weekTitle(parseDateText(data.weekText), data.schedules, data.tasks) : ""
    const summary = data ? countLine(data.schedules, data.tasks) : ""

    return (
        <>
            <WeekHeader
                weekStart={weekStart}
                today={today}
                isThisWeek={offset === 0}
                title={title}
                summary={summary}
                onPrev={() => moveTo(offset - 1)}
                onNext={() => moveTo(offset + 1)}
                onToday={() => moveTo(0)}
                onOpenSettings={onOpenSettings}
            />
            <DayRow weekStart={weekStart} today={today} />
            {error && <p className="error section" role="alert">{error}</p>}
            {!data && !error && <p className="hint section">불러오는 중...</p>}
            {data && (
                <>
                    <ScheduleList schedules={data.schedules} onEdit={onEdit} />
                    <TaskList tasks={data.tasks} today={today} busyIds={busyIds} error={taskError} onToggle={toggleTask} onEdit={onEdit} />
                    <MemoList memos={data.memos} onEdit={onEdit} />
                </>
            )}
        </>
    )
}

export default WeekView
