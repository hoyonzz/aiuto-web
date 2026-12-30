// 어느 메모의 압정인지 읽어 줄 앞부분
function opening(content) {
    const chars = [...content.replace(/\s+/g, " ").trim()]
    return chars.length > 10 ? `${chars.slice(0, 10).join("").trim()}…` : chars.join("")
}

// 고정 여부는 aria-pressed로 알린다. 이름은 눌러도 바꾸지 않는다
function PinButton({ memo, busy, onToggle }) {
    return (
        <button
            type="button"
            className="pin"
            aria-label={`${opening(memo.content)} 고정`}
            aria-pressed={memo.is_pinned}
            aria-disabled={busy}
            data-pin={memo.id}
            onClick={(e) => onToggle(memo, e.currentTarget)}
        >
            <svg viewBox="0 0 24 30" width="22" height="27.5" aria-hidden="true">
                <path className="pin__needle" d="M12 18 L12 27" />
                <path className="pin__body" d="M8.6 9.8 Q8.9 7 8.2 5 H15.8 Q15.1 7 15.4 9.8 Q19 11.8 19.2 15.4 Q19.2 17.4 17 17.6 Q12 18.4 7 17.6 Q4.8 17.4 4.8 15.4 Q5 11.8 8.6 9.8 Z" />
                <rect className="pin__top" x="6.6" y="2" width="10.8" height="4.2" rx="2.1" />
                <path className="pin__shine" d="M10.4 8 Q10.5 9.8 9.6 11" />
            </svg>
        </button>
    )
}

export default PinButton
