import { useState } from "react"
import { apiFetch } from "./api"
import { errorText } from "./errorText"

// 메모 고정과 해제. setData는 useViewData의 것이고 data.memos를 고친다.
// onChanged는 보이는 화면들을 함께 다시 부르게 한다. 순서는 다시 불러온 대로 바뀐다
export function usePinToggle(setData, onChanged) {
    const [busyIds, setBusyIds] = useState([])
    const [pinError, setPinError] = useState("")

    // 바꿨으면 true, 실패했으면 false
    const togglePin = async (memo) => {
        // 처리 중인 것은 다시 누를 수 없다. disabled를 쓰면 키보드 초점이 사라진다
        if (busyIds.includes(memo.id)) return
        setPinError("")
        setBusyIds((ids) => [...ids, memo.id])
        try {
            const saved = await apiFetch(`/api/v1/memos/${memo.id}`, {
                method: "PATCH",
                body: JSON.stringify({ is_pinned: !memo.is_pinned }),
            })
            setData((prev) => prev && { ...prev, memos: prev.memos.map((m) => (m.id === saved.id ? saved : m)) })
            onChanged()
            return true
        } catch (err) {
            setPinError(errorText(err))
            return false
        } finally {
            setBusyIds((ids) => ids.filter((id) => id !== memo.id))
        }
    }

    return { busyIds, pinError, togglePin }
}
