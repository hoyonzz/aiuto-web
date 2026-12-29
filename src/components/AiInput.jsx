// 적기 시트 안의 입력 폼. status는 "idle" | "busy" | "failed"
function AiInput({ text, status, errorMessage, onChange, onSubmit, onLater }) {
    const busy = status === "busy"
    const failed = status === "failed"

    let hint = "떠오른 대로 적어 주세요. 정리는 제가 할게요"
    if (busy) hint = "적은 걸 정리하고 있어요"
    if (failed) hint = errorMessage || "적은 글은 여기 그대로 있어요. 나중에 펜을 누르면 다시 나와요"

    return (
        <form
            className="write-form"
            onSubmit={(e) => {
                e.preventDefault()
                onSubmit()
            }}
        >
            <textarea
                aria-label="떠오른 것"
                rows="3"
                maxLength="2000"
                placeholder="예: 이번 주말에 대청소하기"
                value={text}
                readOnly={busy}
                onChange={(e) => onChange(e.target.value)}
            />
            <p className="hint" role="status">{hint}</p>
            <div className="write-form__buttons">
                <button type="submit" className="button button--main" disabled={busy || !text.trim()}>
                    {failed ? "다시 해 볼래요" : "적어 두기"}
                </button>
                {failed && (
                    <button type="button" className="button" onClick={onLater}>나중에 할게요</button>
                )}
            </div>
        </form>
    )
}

export default AiInput
