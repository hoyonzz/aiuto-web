// 아래 메뉴. view는 "day" | "week" | "month" | "memo".
const TABS = [
    {
        key: "day",
        label: "일간",
        icon: (
            <>
                <circle cx="14" cy="14" r="5" />
                <path d="M23 14L25 14" />
                <path d="M20.36 20.36L21.78 21.78" />
                <path d="M14 23L14 25" />
                <path d="M7.64 20.36L6.22 21.78" />
                <path d="M5 14L3 14" />
                <path d="M7.64 7.64L6.22 6.22" />
                <path d="M14 5L14 3" />
                <path d="M20.36 7.64L21.78 6.22" />
            </>
        ),
    },
    {
        key: "week",
        label: "주간",
        icon: <polygon points="14.00,5.00 16.88,10.64 23.13,11.63 18.66,16.11 19.64,22.37 14.00,19.50 8.36,22.37 9.34,16.11 4.87,11.63 11.12,10.64" />,
    },
    {
        key: "month",
        label: "월간",
        icon: <path d="M17.5 5a9.8 9.8 0 1 0 6 13.8A8.6 8.6 0 0 1 17.5 5z" />,
    },
    {
        key: "memo",
        label: "메모",
        icon: <path d="M9.5 5h9a2 2 0 0 1 2 2v15.5L14 18l-6.5 4.5V7a2 2 0 0 1 2-2z" />,
    },
]

function BottomNav({ view, onChange }) {
    return (
        <nav className="nav" aria-label="보기 바꾸기">
            {TABS.map((tab) => (
                <button
                    key={tab.key}
                    type="button"
                    className={`nav__item nav__item--${tab.key}`}
                    aria-current={view === tab.key ? "page" : undefined}
                    onClick={() => onChange(tab.key)}
                >
                    <svg
                        aria-hidden="true"
                        width="26"
                        height="26"
                        viewBox="0 0 28 28"
                        fill="currentColor"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        {tab.icon}
                    </svg>
                    {tab.label}
                </button>
            ))}
        </nav>
    )
}

export default BottomNav
