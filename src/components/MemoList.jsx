function MemoList({ memos }) {
    return (
        <section className="section">
            <h2 className="section__title">메모</h2>
            {memos.length === 0 && <p className="card card--empty">떠오른 생각은 여기 모여요</p>}
            <ul className="list">
                {memos.map((memo) => (
                    <li key={memo.id} className="card card--memo">
                        <span className="card__clamp">{memo.content}</span>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default MemoList
