import Logo from "./Logo"
import Stamp from "./Stamp"
import LoginForm from "./LoginForm"

function LoginScreen({ onLogin }) {
    // 우표는 오늘 날짜의 달로 고른다
    const month = new Date().getMonth() + 1

    return (
        <div className="screen screen--login">
            <header className="login-top">
                <div className="brand">
                    <Logo />
                    <span className="brand__name">
                        Aiuto
                        <span className="brand__sub">아이우토</span>
                    </span>
                </div>
                <Stamp month={month} />
            </header>
            <h1 className="login-title">
                문득 떠오르면, 적어 두세요.
                <br />
                Aiuto가 곁에서 챙길게요.
            </h1>
            <LoginForm onLogin={onLogin} />
        </div>
    )
}

export default LoginScreen
