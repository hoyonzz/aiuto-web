import Logo from "./Logo"
import Stamp from "./Stamp"
import Postmark from "./Postmark"
import LoginForm from "./LoginForm"

// turning이면 로그인한 뒤에 넘어가는 중인 첫 장이다
function LoginScreen({ onLogin, turning, inert, onTurned }) {
    const today = new Date()

    return (
        <div
            className={turning ? "screen screen--login screen--turning" : "screen screen--login"}
            inert={inert}
            onAnimationEnd={(e) => e.target === e.currentTarget && onTurned()}
        >
            <header className="login-top">
                <div className="brand">
                    <Logo />
                    <span className="brand__name">Aiuto</span>
                </div>
                <div className="login-stamp">
                    <Stamp month={today.getMonth() + 1} width={104} />
                    <Postmark date={today} />
                </div>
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
