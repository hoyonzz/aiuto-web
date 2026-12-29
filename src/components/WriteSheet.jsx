import { useEffect, useRef, useState } from "react"
import { apiFetch, waitForJob } from "../api"
import { itemKey } from "../edit"
import { errorText } from "../errorText"
import { describeResult } from "../result"
import AiInput from "./AiInput"
import Bubble from "./Bubble"

const LATE_MESSAGE =
    "정리가 조금 늦어지고 있어요. 잠시 뒤에도 안 보이면 펜을 눌러 다시 적어 주세요. 글은 그대로 있어요"
const FAILED_MESSAGE = "방금 적은 글은 아직 정리하지 못했어요. 글은 그대로 있어요"

// 아래에서 올라오는 적기 시트와, 정리 결과를 알려 주는 말풍선.
// 시트는 닫아도 화면 밖으로만 내려가서, 처리 중인 요청이 끝까지 이어진다.
function WriteSheet({ open, hideBubble, inertBubble, changedKeys, onOpen, onClose, onDone, onEdit }) {
    const [text, setText] = useState("")
    const [status, setStatus] = useState("idle")
    const [errorMessage, setErrorMessage] = useState("")
    // null | { type: "done", sentence } | { type: "late" }
    const [notice, setNotice] = useState(null)
    const sheetRef = useRef(null)
    // 요청이 끝났을 때 시트가 열려 있는지 알기 위한 값
    const openRef = useRef(open)

    useEffect(() => {
        openRef.current = open
    }, [open])

    // 닫을 때 실패 화면은 보통 적기 화면으로 되돌린다. 글은 남는다
    const handleClose = () => {
        if (status === "failed") setStatus("idle")
        onClose()
    }

    // 열리면 입력창으로 초점을 옮긴다
    useEffect(() => {
        if (open) {
            // preventScroll: 시트가 올라오기 전에 초점을 주면 브라우저가 바탕 종이를 밀어 올린다
            sheetRef.current.querySelector("textarea").focus({ preventScroll: true })
        }
    }, [open])

    // 열려 있는 동안 Esc로 닫는다
    useEffect(() => {
        if (!open) return
        const handleKeyDown = (e) => {
            if (e.key === "Escape") handleClose()
        }
        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    })

    // 말풍선이 사라지면 누르던 버튼도 없어지므로, 초점을 적기 버튼으로 옮긴다
    const dismissNotice = () => {
        setNotice(null)
        onClose()
    }

    const handleChange = (value) => {
        setText(value)
        setNotice(null)
    }

    const handleSubmit = async () => {
        setStatus("busy")
        setNotice(null)
        setErrorMessage("")

        let jobId
        try {
            const accepted = await apiFetch("/api/v1/ai/ingest", {
                method: "POST",
                body: JSON.stringify({ text }),
            })
            jobId = accepted.job_id
        } catch (err) {
            // 연결 오류는 서버가 준 문구가 아니므로 기본 설명을 보여 준다
            setErrorMessage(err instanceof TypeError ? "" : errorText(err))
            setStatus("failed")
            return
        }

        // 여기부터는 서버가 글을 받은 뒤라, 결과를 모르는 것은 실패가 아니라 늦어지는 것이다
        let job
        try {
            job = await waitForJob(jobId)
        } catch {
            job = null
        }

        if (job?.status === "FAILED") {
            setStatus("failed")
            return
        }

        if (job) {
            onDone()
            const sentence = await describeResult(job)
            setText("")
            setNotice({ type: "done", sentence })
        } else {
            onDone()
            setNotice({ type: "late" })
        }
        setStatus("idle")
        if (openRef.current) onClose()
    }

    let message = null
    let actions = []
    // 말풍선이 말한 것을 고치거나 지웠으면 더 말하지 않는다
    const sentence = notice?.type === "done" ? notice.sentence : null
    const outdated = sentence?.item && changedKeys.includes(itemKey(sentence.type, sentence.item.id))
    if (!open && status === "busy") {
        message = "적은 걸 정리하고 있어요"
    } else if (!open && status === "failed") {
        message = FAILED_MESSAGE
        actions = [{ label: "다시 볼래요", onClick: onOpen }]
    } else if (!open && notice?.type === "late") {
        message = LATE_MESSAGE
        actions = [{ label: "알겠어요", onClick: dismissNotice }]
    } else if (!open && sentence && !outdated) {
        message = (
            <>
                {sentence.name && <b>{sentence.name}</b>}
                {sentence.rest}
            </>
        )
        actions = [{ label: "맞아요", onClick: dismissNotice }]
        // 만들어진 것을 불러왔을 때만 고칠 수 있다
        if (sentence.item) {
            actions.push({
                label: "고칠래요",
                onClick: (e) => onEdit(sentence.type, sentence.item, e.currentTarget),
            })
        }
    }

    const title = status === "failed" ? "지금은 정리가 안 돼요" : "뭐가 떠올랐어요?"

    return (
        <>
            {!hideBubble && (
                <Bubble actions={actions} inert={inertBubble}>{message}</Bubble>
            )}
            <div
                className={open ? "backdrop backdrop--open" : "backdrop"}
                aria-hidden="true"
                onClick={handleClose}
            />
            <section
                ref={sheetRef}
                className={open ? "sheet sheet--open" : "sheet"}
                role="dialog"
                aria-labelledby="write-title"
                inert={!open}
            >
                <div className="sheet__top">
                    <h2 id="write-title" className="sheet__title">{title}</h2>
                    <button type="button" className="text-button" onClick={handleClose}>닫기</button>
                </div>
                <AiInput
                    text={text}
                    status={status}
                    errorMessage={errorMessage}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    onLater={handleClose}
                />
            </section>
        </>
    )
}

export default WriteSheet
