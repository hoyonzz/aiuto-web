import { useState } from "react"
import { apiFetch, waitForJob } from "../api"
import ResultCard from "./ResultCard"

function AiInput( {onDone }) {
    const [text, setText] = useState("")
    const [error, setError] = useState("")
    const [processing, SetProcessing] = useState(false)
    const [card, setCard] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setCard(null)
        SetProcessing(true)
        try {
            const job = await apiFetch("/api/v1/ai/ingest", {
                method: "POST",
                body: JSON.stringify({ text: text}),
            })
            setText("")
            const result = await waitForJob(job.job_id)
            setCard({ text: text, result: result})
            onDone()
        } catch (err) {
            setError(err.message)
        } finally {
            SetProcessing(false)
        }
    }

    return (
        <form className="write-form" onSubmit={handleSubmit}>
            <textarea
                aria-label="떠오른 것"
                rows="3"
                placeholder="예: 이번 주말에 대청소하기"
                value={text}
                onChange={(e) => {
                    setText(e.target.value)
                    setCard(null)
                }}
            />
            <p className="hint">떠오른 대로 적어 주세요. 정리는 제가 할게요</p>
            <button type="submit" className="button button--main" disabled={processing}>적어 두기</button>
            {processing && <p className="hint">AI가 정리하는 중...</p>}
            {error && <p className="error" role="alert">{error}</p>}
            {card && <ResultCard text={card.text} result={card.result} />}
        </form>
    )
}

export default AiInput