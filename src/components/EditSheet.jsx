import { useEffect, useRef, useState } from "react"
import { apiFetch } from "../api"
import { errorText } from "../errorText"
import { KINDS, canSave, deleteQuestion, initialValues, itemKey, saveRequest } from "../edit"
import EditForm from "./EditForm"
import DeleteConfirm from "./DeleteConfirm"

function freshState(target) {
    return {
        seq: target?.seq,
        values: target && initialValues(target.type, target.item),
        confirming: false,
        busy: false,
        error: "",
    }
}

// 아래에서 올라오는 고치기 시트. target은 { type, item, seq }이고 seq는 열 때마다 달라진다
function EditSheet({ open, target, onClose, onSaved, onFailed }) {
    const [state, setState] = useState(() => freshState(target))
    const sheetRef = useRef(null)

    // 새로 열면 칸을 저장돼 있는 값으로 다시 채운다
    if (state.seq !== target?.seq) {
        setState(freshState(target))
    }
    const { seq, values, confirming, busy, error } = state
    const update = (changes) => setState((prev) => ({ ...prev, ...changes }))

    // 처리 중에 닫으면 실패를 알릴 곳이 없으므로 닫지 않는다
    const handleClose = () => {
        if (!busy) onClose()
    }

    const send = async (url, options) => {
        update({ busy: true, error: "" })
        try {
            await apiFetch(url, options)
            update({ busy: false })
            onSaved(itemKey(target.type, target.item.id))
        } catch (err) {
            update({ busy: false, error: errorText(err) })
            // 다른 사람이 먼저 지웠을 수 있어서 뒤의 화면을 다시 불러온다
            onFailed()
        }
    }

    const handleSave = () => {
        if (busy || !canSave(values)) return
        const request = saveRequest(target.type, target.item, values)
        if (!request) {
            onClose()
            return
        }
        send(request.url, { method: request.method, body: JSON.stringify(request.body) })
    }

    const handleDelete = () => {
        if (busy) return
        send(`/api/v1/${KINDS[target.type].path}/${target.item.id}`, { method: "DELETE" })
    }

    // 초점: 고치기는 선택된 종류, 지우기 확인은 "그냥 둘게요". 내용 칸에 두면 휴대폰 키보드가 바로 올라온다
    useEffect(() => {
        if (!open) return
        const selector = confirming ? "[data-keep]" : "input[type='radio']:checked"
        // preventScroll: 시트가 올라오기 전에 초점을 주면 브라우저가 바탕 종이를 밀어 올린다
        sheetRef.current.querySelector(selector).focus({ preventScroll: true })
    }, [open, confirming, seq])

    // Esc: 지우기 확인에서는 고치기로, 고치기에서는 닫기
    useEffect(() => {
        if (!open) return
        const handleKeyDown = (e) => {
            if (e.key !== "Escape" || busy) return
            if (confirming) update({ confirming: false, error: "" })
            else onClose()
        }
        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    })

    let title = "어떻게 고칠까요?"
    if (confirming) title = deleteQuestion(target.type, target.item)

    return (
        <>
            <div
                className={open ? "backdrop backdrop--open" : "backdrop"}
                aria-hidden="true"
                onClick={handleClose}
            />
            <section
                ref={sheetRef}
                className={open ? "sheet sheet--open" : "sheet"}
                role="dialog"
                aria-labelledby="edit-title"
                inert={!open}
            >
                <div className="sheet__top">
                    <h2 id="edit-title" className="sheet__title">{title}</h2>
                    {!confirming && (
                        <button type="button" className="text-button" aria-disabled={busy} onClick={handleClose}>닫기</button>
                    )}
                </div>
                {target && values && !confirming && (
                    <EditForm
                        type={target.type}
                        values={values}
                        busy={busy}
                        error={error}
                        // 보낸 뒤에 고친 값은 사라지므로 처리 중에는 바꾸지 않는다
                        onChange={(changes) => !busy && update({ values: { ...values, ...changes } })}
                        onSubmit={handleSave}
                        onDelete={() => !busy && update({ confirming: true, error: "" })}
                    />
                )}
                {confirming && (
                    <DeleteConfirm
                        busy={busy}
                        error={error}
                        onKeep={() => !busy && update({ confirming: false, error: "" })}
                        onDelete={handleDelete}
                    />
                )}
            </section>
        </>
    )
}

export default EditSheet
