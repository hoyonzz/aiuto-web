import { useState } from "react"
import { login } from "../api"

// 공개 데모 계정
const DEMO_EMAIL = "demo@example.com"
const DEMO_PASSWORD = "aiuto-demo-1234"

function LoginForm({onLogin}) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const tryLogin = async (loginEmail, loginPassword) => {
        setError("")
        try {
            await login(loginEmail, loginPassword)
            onLogin()
        } catch (err) {
            setError(err.message)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        tryLogin(email, password)
    }

    return (
        <form onSubmit={handleSubmit}>
            <button type="button" onClick={() => tryLogin(DEMO_EMAIL, DEMO_PASSWORD)}>데모로 둘러보기</button>
            <p>데모는 여러 사람이 함께 씁니다. 개인정보는 입력하지 마세요.</p>
            <p>로그인이 필요합니다.</p>
            <input 
                type="email"
                placeholder="이메일"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="비밀번호"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">로그인</button>
            {error && <p>{error}</p>}
        </form>
    )
}

export default LoginForm