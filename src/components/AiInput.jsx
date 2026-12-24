import { useState } from "react"
import { apiFetch, waitForJob } from "../api"

function AiInput() {
    const [text, setText] = useState("")
    const [error, setError] = useState("")
    const [processing, SetProcessing] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        SetProcessing(true)
        try {
            const job = await apiFetch("/api/v1/ai/ingest", {
                method: "POST",
                body: JSON.stringify({ text: text}),
            })
            console.log("접수:", job)
            setText("")
            const result = await waitForJob(job.job_id)
            console.log("결과:", result)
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
        </form>
    )
}

export default AiInput