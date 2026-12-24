import { useState } from "react"
import { apiFetch, waitForJob } from "../api"
import ResultCard from "./ResultCard"

function AiInput() {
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
            console.log("접수:", job)
            setText("")
            const result = await waitForJob(job.job_id)
            setCard({ text: text, result: result})
        } catch (err) {
            setError(err.message)
        } finally {
            SetProcessing(false)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="예시: 내일 오후 3시에 치과 예약하기"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" disabled={processing}>보내기</button>
            {processing && <p>AI가 정리하는 중...</p>}
            {error && <p>{error}</p>}
            {card && <ResultCard text={card.text} result={card.result} onClose={() => setCard(null)} />}
        </form>
    )
}

export default AiInput