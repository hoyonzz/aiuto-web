import { useState } from "react"
import { apiFetch } from "../api"

function AiInput() {
    const [text, setText] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        try {
            const job = await apiFetch("/api/v1/ai/ingest", {
                method: "POST",
                body: JSON.stringify({ text: text}),
            })
            console.log("접수:", job)
            setText("")
        } catch (err) {
            setError(err.message)
        }
    }
    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="내용"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">보내기</button>
            {error && <p>{error}</p>}
        </form>
    )
}

export default AiInput