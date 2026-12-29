import { itemKey } from "../edit"

function MemoList({ memos, onEdit }) {
    return (
        <section className="section">
            <h2 className="section__title">메모</h2>
            {memos.length === 0 && <p className="card card--empty">떠오른 생각은 여기 모여요</p>}
            <ul className="list">
                {memos.map((memo) => (
                    <li key={memo.id}>
                        <button
                            type="button"
                            className="card card--memo card--button"
                            aria-haspopup="dialog"
                            data-card={itemKey("memo", memo.id)}
                            onClick={(e) => onEdit("memo", memo, e.currentTarget)}
                        >
                            <span className="card__clamp">{memo.content}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default MemoList
