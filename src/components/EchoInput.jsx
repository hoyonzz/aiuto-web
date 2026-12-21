import { useState } from "react"


function EchoInput() {
    const [text, setText] = useState("안녕")

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("보냄:", text)
        setText("") // 보낸 뒤 입력창은 비우기
    }

    return (
        <form onSubmit={handleSubmit}>
            <input value={text}
                onChange={(e) => setText(e.target.value)} />
            <button type="submit">보내기</button>
            <p>지금 친 글자: {text}</p>
        </form>
    )
}

export default EchoInput