import Logo from "./Logo"

// 메뉴 위에 뜨는 Aiuto의 말풍선.
// 화면을 읽어 주는 도구가 알 수 있게, 내용이 없어도 role="status" 영역은 남겨 둔다
function Bubble({ children, action }) {
    return (
        <div className="bubble-area" role="status">
            {children && (
                <div className="bubble">
                    <Logo />
                    <div className="bubble__body">
                        <p className="bubble__text">{children}</p>
                        {action && (
                            <button type="button" className="bubble__button" onClick={action.onClick}>
                                {action.label}
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default Bubble
