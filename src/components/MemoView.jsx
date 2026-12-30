import { useEffect, useRef } from "react"
import { loadAll } from "../load"
import { useViewData } from "../useViewData"
import { usePinToggle } from "../usePinToggle"
import { countText } from "../week"
import ViewHeader from "./ViewHeader"
import MemoCard from "./MemoCard"

// 시안의 카드마다 다른 위아래 여백. 최신순 여덟 장을 한 묶음으로 되풀이한다
const PADS = ["a", "b", "b", "c", "b", "d", "c", "b"]

async function loadMemos() {
    return { memos: await loadAll("/api/v1/memos") }
}

function MemoView({ refreshKey, onChanged, onOpenSettings, onEdit, onLoaded }) {
    const { data, error, setData } = useViewData(loadMemos, "memos", refreshKey, onLoaded)
    const today = new Date()
    const memos = data?.memos ?? []
    const { busyIds, pinError, togglePin } = usePinToggle(setData, onChanged)

    // 고정하면 카드가 옮겨 가며 새로 그려진다. 키보드 초점을 돌려줄 압정: { id, refreshKey }
    const focusRef = useRef(null)
    useEffect(() => {
        const wanted = focusRef.current
        // 누른 뒤에 다시 부른 목록이 와야 한다
        if (!wanted || !data || data.refreshKey <= wanted.refreshKey) return
        // 그사이 다른 곳으로 옮긴 초점은 빼앗지 않는다
        if (document.activeElement === document.body) {
            document.querySelector(`[data-pin="${wanted.id}"]`)?.focus({ preventScroll: true })
        }
        if (busyIds.length === 0 && data.refreshKey === refreshKey) focusRef.current = null
    }, [data, busyIds, refreshKey])

    const handleTogglePin = async (memo, button) => {
        if (document.activeElement === button) focusRef.current = { id: memo.id, refreshKey }
        const done = await togglePin(memo)
        if (done === false && focusRef.current?.id === memo.id) focusRef.current = null
    }

    // 최신순으로 왼쪽, 오른쪽 번갈아 놓는다. 색은 시안처럼 줄마다 어긋나게 섞는다
    const column = (side) => (
        <ul className="memo-board__column">
            {memos.map((memo, i) =>
                i % 2 === side ? (
                    <MemoCard
                        key={memo.id}
                        memo={memo}
                        today={today}
                        tone={i % 4 === 0 || i % 4 === 3 ? "green" : "soft"}
                        pad={PADS[i % PADS.length]}
                        onEdit={onEdit}
                        pinBusy={busyIds.includes(memo.id)}
                        onTogglePin={handleTogglePin}
                    />
                ) : null,
            )}
        </ul>
    )

    // 다른 곳으로 초점이 가면 돌려주지 않는다. 그 카드도 다시 그려지며 초점을 잃을 수 있다
    const handleBoardFocus = (e) => {
        if (e.target.dataset.pin !== String(focusRef.current?.id)) focusRef.current = null
    }

    return (
        <>
            <ViewHeader
                name="책갈피에 끼워 둔"
                title="메모"
                summary={memos.length > 0 ? `모두 ${countText(memos.length, "장")}` : ""}
                stampMonth={today.getMonth() + 1}
                onOpenSettings={onOpenSettings}
            />
            {error && <p className="error section" role="alert">{error}</p>}
            {pinError && <p className="error section" role="alert">{pinError}</p>}
            {!data && !error && <p className="hint section">불러오는 중...</p>}
            {data && memos.length === 0 && <p className="card card--empty section">떠오른 생각은 여기 모여요</p>}
            {memos.length > 0 && (
                <div className="memo-board" onFocus={handleBoardFocus}>
                    {column(0)}
                    {column(1)}
                </div>
            )}
        </>
    )
}

export default MemoView
