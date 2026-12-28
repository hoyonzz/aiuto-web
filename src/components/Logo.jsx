// 노란 메모지 얼굴
function Logo({ size = 46 }) {
    return (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 46 46">
            <path d="M13 4h20a9 9 0 0 1 9 9v17L30 42H13a9 9 0 0 1-9-9V13a9 9 0 0 1 9-9z" fill="#F0C77C" />
            <path d="M42 30h-7a5 5 0 0 0-5 5v7z" fill="#D9A54E" />
            <circle cx="16.5" cy="20" r="2.3" fill="#23304A" />
            <circle cx="28.5" cy="20" r="2.3" fill="#23304A" />
            <path d="M18.5 26.5q4 3.6 8 0" stroke="#23304A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
    )
}

export default Logo
