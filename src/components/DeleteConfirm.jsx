// 지우기 확인. 제목(질문)은 시트가 보여 준다
function DeleteConfirm({ busy, error, onKeep, onDelete }) {
    return (
        <div className="edit-body">
            <p className="edit-notice">지운 내용은 되돌릴 수 없어요</p>
            {error && <p className="error" role="alert">{error}</p>}
            <div className="button-row">
                <button type="button" className="button" data-keep aria-disabled={busy} onClick={onKeep}>
                    그냥 둘게요
                </button>
                <button type="button" className="button button--danger" aria-disabled={busy} onClick={onDelete}>지울게요</button>
            </div>
        </div>
    )
}

export default DeleteConfirm
