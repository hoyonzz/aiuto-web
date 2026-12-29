import { loadAll } from "../load"
import { useViewData } from "../useViewData"
import { countText } from "../week"
import ViewHeader from "./ViewHeader"
import MemoCard from "./MemoCard"

// 시안의 카드마다 다른 위아래 여백. 최신순 여덟 장을 한 묶음으로 되풀이한다
const PADS = ["a", "b", "b", "c", "b", "d", "c", "b"]

async function loadMemos() {
    return { memos: await loadAll("/api/v1/memos") }
}

function MemoView({ refreshKey, onOpenSettings, onEdit, onLoaded }) {
    const { data, error } = useViewData(loadMemos, "memos", refreshKey, onLoaded)
    const today = new Date()
    const memos = data?.memos ?? []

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
                    />
                ) : null,
            )}
        </ul>
    )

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
            {!data && !error && <p className="hint section">불러오는 중...</p>}
            {data && memos.length === 0 && <p className="card card--empty section">떠오른 생각은 여기 모여요</p>}
            {memos.length > 0 && (
                <div className="memo-board">
                    {column(0)}
                    {column(1)}
                </div>
            )}
        </>
    )
}

export default MemoView
