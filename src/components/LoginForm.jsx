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
        <form className="login-form" onSubmit={handleSubmit}>
            <label className="field">
                이메일
                <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </label>
            <label className="field">
                비밀번호
                <input
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </label>
            {error && <p className="error" role="alert">{error}</p>}
            <button type="submit" className="button button--main login-form__submit">로그인</button>
            <div className="login-form__demo">
                <button type="button" className="button button--sub" onClick={() => tryLogin(DEMO_EMAIL, DEMO_PASSWORD)}>가입 없이 둘러보기</button>
                <p className="notice">데모는 여러 사람이 함께 씁니다.<br />개인정보는 입력하지 마세요.</p>
            </div>
        </form>
    )
}

export default LoginForm