import { itemKey } from "../edit"
import { toDateText } from "../week"
import PinButton from "./PinButton"

// "오늘", "12월 21일", 올해가 아니면 "2025년 12월 21일"
function writtenDay(createdAt, today) {
    const date = new Date(createdAt)
    if (toDateText(date) === toDateText(today)) return "오늘"
    const year = date.getFullYear() === today.getFullYear() ? "" : `${date.getFullYear()}년 `
    return `${year}${date.getMonth() + 1}월 ${date.getDate()}일`
}

// tone은 색("green" | "soft"), pad는 위아래 여백("a" ~ "d")
function MemoCard({ memo, today, tone, pad, onEdit, pinBusy, onTogglePin }) {
    return (
        <li className="memo-board__item">
            <button
                type="button"
                className={`memo-card memo-card--${tone} memo-card--${pad}`}
                aria-haspopup="dialog"
                data-card={itemKey("memo", memo.id)}
                onClick={(e) => onEdit("memo", memo, e.currentTarget)}
            >
                <span className="memo-card__content">{memo.content}</span>
                <span className="memo-card__day">{writtenDay(memo.created_at, today)}</span>
            </button>
            {/* 카드가 button이라 안에 넣지 못하고 나란히 두어 겹친다 */}
            <PinButton memo={memo} busy={pinBusy} onToggle={onTogglePin} />
        </li>
    )
}

export default MemoCard
