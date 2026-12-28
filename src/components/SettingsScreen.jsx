function SettingsScreen({ onClose, onLogout }) {
    return (
        <div className="settings">
            <div className="settings__top">
                <h2 className="settings__title">설정</h2>
                <button type="button" className="text-button" onClick={onClose}>닫기</button>
            </div>
            <button type="button" className="button button--sub settings__logout" onClick={onLogout}>로그아웃</button>
        </div>
    )
}

export default SettingsScreen
