import { MEMO_MAX, TITLE_MAX, canSave, changeKind, needsNewTitle, titleOf } from "../edit"
import { toDateText } from "../week"
import KindPicker from "./KindPicker"

// 고치기 화면. type은 저장돼 있는 종류, values.kind는 지금 고른 종류
function EditForm({ type, values, busy, error, onChange, onSubmit, onDelete }) {
    const { kind, text, date, time } = values
    const isMemo = kind === "memo"
    // 긴 메모를 일정·할 일로 바꾸면 제목을 새로 받는다
    const newTitle = needsNewTitle(values)
    const loseMemo = type === "memo" && newTitle

    const changeTitle = (value) => {
        const title = value.replace(/\n/g, " ")
        onChange(newTitle ? { shortTitle: title } : { text: title })
    }
    // 제목은 한 줄이므로 Enter는 줄바꿈 대신 저장한다. 한글을 조합하는 중의 Enter는 넘어간다
    const submitOnEnter = (e) => {
        if (e.key !== "Enter" || e.nativeEvent.isComposing) return
        e.preventDefault()
        e.currentTarget.form.requestSubmit()
    }
    const changeDate = (value) => onChange({ date: value, dateFilled: false })

    return (
        <form
            className="edit-body"
            onSubmit={(e) => {
                e.preventDefault()
                onSubmit()
            }}
        >
            <KindPicker value={kind} onChange={(next) => onChange(changeKind(values, next))} />

            <label className="field">
                내용
                {isMemo ? (
                    <textarea rows="4" maxLength={MEMO_MAX} value={text} onChange={(e) => onChange({ text: e.target.value })} />
                ) : (
                    // input이면 안드로이드 크롬이 자판 위에 비밀번호·카드·주소 줄을 띄워서 한 줄짜리 textarea를 쓴다
                    <textarea
                        className="title-input"
                        rows="1"
                        enterKeyHint="done"
                        maxLength={TITLE_MAX}
                        value={titleOf(values)}
                        onChange={(e) => changeTitle(e.target.value)}
                        onKeyDown={submitOnEnter}
                    />
                )}
            </label>

            {loseMemo && (
                <>
                    <p className="edit-notice" role="status">
                        메모가 길어서 제목을 새로 적어 주세요. 바꾸면 메모 원문은 남지 않아요
                    </p>
                    <label className="field">
                        원래 메모
                        <textarea className="edit-original" rows="4" readOnly value={text} />
                    </label>
                </>
            )}

            {kind === "schedule" && (
                <div className="field-row">
                    <label className="field">
                        날짜
                        <input type="date" required value={date} onChange={(e) => changeDate(e.target.value)} />
                    </label>
                    <label className="field">
                        시간
                        <input type="time" required value={time} onChange={(e) => onChange({ time: e.target.value })} />
                    </label>
                </div>
            )}
            {kind === "task" && (
                <>
                    {date && (
                        <label className="field">
                            언제까지
                            <input type="date" value={date} onChange={(e) => changeDate(e.target.value)} />
                        </label>
                    )}
                    <button
                        type="button"
                        className="date-toggle"
                        aria-disabled={busy}
                        onClick={() => changeDate(date ? "" : toDateText(new Date()))}
                    >
                        {date ? "마감 없애기" : "마감 정하기"}
                    </button>
                </>
            )}

            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit" className="button button--main" disabled={!canSave(values)} aria-disabled={busy}>
                고치기
            </button>
            <button type="button" className="delete-button" aria-disabled={busy} onClick={onDelete}>지우기</button>
        </form>
    )
}

export default EditForm
