// 펼친 화면의 색인 탭. 월간은 늘 왼쪽에 펼쳐져 있어서 없다. 설정도 여기서 연다
const TABS = [
    { key: "day", label: "일간" },
    { key: "week", label: "주간" },
    { key: "memo", label: "메모" },
]

// view는 고른 메뉴, 설정을 열었으면 "settings"
function SideTabs({ view, onChange, onOpenSettings, inert }) {
    return (
        <nav className="side-tabs" aria-label="보기 바꾸기" inert={inert}>
            {TABS.map((tab) => (
                <button
                    key={tab.key}
                    type="button"
                    className={`side-tabs__item side-tabs__item--${tab.key}`}
                    aria-current={view === tab.key ? "page" : undefined}
                    onClick={() => onChange(tab.key)}
                >
                    {tab.label}
                </button>
            ))}
            <button
                type="button"
                className="side-tabs__item side-tabs__item--settings"
                aria-current={view === "settings" ? "page" : undefined}
                onClick={onOpenSettings}
            >
                설정
            </button>
        </nav>
    )
}

export default SideTabs
