const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"]

// 우표에 찍히는 날짜 소인
function Postmark({ date, width = 118 }) {
    return (
        <svg className="postmark" aria-hidden="true" width={width} height={(width * 72) / 118} viewBox="0 0 118 72" fill="none" stroke="#23304A" strokeWidth="1.8">
            <g transform="rotate(-10 36 36)">
                <circle cx="36" cy="36" r="31" />
                <circle cx="36" cy="36" r="26.5" strokeWidth="1" />
                <g className="postmark__text" textAnchor="middle" fill="#23304A" stroke="none">
                    <text x="36" y="27" fontSize="11">{date.getFullYear()}</text>
                    <text x="36" y="43" fontSize="16">{date.getMonth() + 1}. {date.getDate()}</text>
                    <text x="36" y="56" fontSize="11">{WEEKDAYS[date.getDay()]}</text>
                </g>
                <path d="M68 24q6-5 12 0t12 0 12 0 12 0M69 34q6-5 12 0t12 0 12 0 12 0M69 44q6-5 12 0t12 0 12 0 12 0" />
            </g>
        </svg>
    )
}

export default Postmark
