import { useEffect, useRef } from "react"
import AiInput from "./AiInput"

// 아래에서 올라오는 적기 시트.
// 닫아도 AiInput은 그대로 두고 화면 밖으로만 내려서, 처리 중인 요청이 끝까지 이어지게 한다.
function WriteSheet({ open, onClose, onDone }) {
    const sheetRef = useRef(null)

    // 열리면 입력창으로 초점을 옮긴다
    useEffect(() => {
        if (open) {
            sheetRef.current.querySelector("textarea").focus()
        }
    }, [open])

    // 열려 있는 동안 Esc로 닫는다
    useEffect(() => {
        if (!open) return
        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose()
        }
        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    }, [open, onClose])

    return (
        <>
            <div
                className={open ? "backdrop backdrop--open" : "backdrop"}
                aria-hidden="true"
                onClick={onClose}
            />
            <section
                ref={sheetRef}
                className={open ? "sheet sheet--open" : "sheet"}
                role="dialog"
                aria-label="적기"
                inert={!open}
            >
                <div className="sheet__top">
                    <h2 className="sheet__title">뭐가 떠올랐어요?</h2>
                    <button type="button" className="text-button" onClick={onClose}>닫기</button>
                </div>
                <AiInput onDone={onDone} />
            </section>
        </>
    )
}

export default WriteSheet
