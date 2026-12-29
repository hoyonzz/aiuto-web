import { useState } from "react"
import { apiFetch } from "./api"
import { errorText } from "./errorText"

// 할 일 끝냄 표시와 해제. setData와 reload는 useViewData의 것이고 data.tasks를 고친다
export function useTaskToggle(setData, reload) {
    const [busyIds, setBusyIds] = useState([])
    const [taskError, setTaskError] = useState("")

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
            reload()
        } catch (err) {
            setTaskError(errorText(err))
        } finally {
            setBusyIds((ids) => ids.filter((id) => id !== task.id))
        }
    }

    const clearTaskError = () => setTaskError("")

    return { busyIds, taskError, toggleTask, clearTaskError }
}
