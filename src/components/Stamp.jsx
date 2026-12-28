// 열두 달 우표. month는 1~12.
const STAMPS = [
    {
        label: "해돋이 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#E9B27C" />
                <circle cx="42" cy="50" r="15" fill="#C4412E" />
                <path d="M10 54h64v28H10z" fill="#3A5876" />
                <path d="M24 62h36M30 69h24M36 76h12" stroke="#E9B27C" strokeWidth="2" strokeLinecap="round" />
            </>
        ),
    },
    {
        label: "매화 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#C9D5DE" />
                <path d="M14 78c12-14 18-20 26-34s14-20 30-28M34 54c10 0 18 2 28 8" stroke="#5B4038" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                <g fill="#C75B6E">
                    <circle cx="40" cy="42" r="6" />
                    <circle cx="54" cy="24" r="5" />
                    <circle cx="60" cy="62" r="6" />
                    <circle cx="27" cy="62" r="4" />
                </g>
                <g fill="#F6DE93">
                    <circle cx="40" cy="42" r="2" />
                    <circle cx="54" cy="24" r="1.7" />
                    <circle cx="60" cy="62" r="2" />
                </g>
            </>
        ),
    },
    {
        label: "새싹 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#E4EACB" />
                <path d="M10 64c20-8 44-8 64 0v18H10z" fill="#7A5B45" />
                <path d="M42 62V36" stroke="#4F7A4B" strokeWidth="4" strokeLinecap="round" />
                <path d="M42 42c-4-14-14-16-22-14 2 10 10 16 22 14z" fill="#5F9159" />
                <path d="M42 36c4-12 12-15 21-13-1 10-9 16-21 13z" fill="#7BAA6B" />
            </>
        ),
    },
    {
        label: "벚나무 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#BFD6E4" />
                <path d="M10 68c22-6 42-6 64 0v14H10z" fill="#8FB27A" />
                <path d="M40 72c0-12 1-16 2-26" stroke="#5B4038" strokeWidth="5" strokeLinecap="round" />
                <g fill="#F0BFC8">
                    <circle cx="42" cy="34" r="15" />
                    <circle cx="28" cy="42" r="10" />
                    <circle cx="56" cy="42" r="10" />
                </g>
                <g fill="#E497A6">
                    <circle cx="38" cy="30" r="3" />
                    <circle cx="50" cy="38" r="3" />
                    <circle cx="28" cy="44" r="2.5" />
                    <circle cx="60" cy="60" r="2" />
                    <circle cx="24" cy="64" r="2" />
                </g>
            </>
        ),
    },
    {
        label: "푸른 언덕 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#D7E6EC" />
                <circle cx="56" cy="26" r="8" fill="#F0C65A" />
                <path d="M10 56c14-14 26-14 38-2s18 8 26 2v26H10z" fill="#6FA06A" />
                <path d="M10 70c18-10 40-10 64 0v12H10z" fill="#4F7F56" />
                <path d="M32 70V58" stroke="#33593B" strokeWidth="2.5" />
                <circle cx="32" cy="55" r="5.5" fill="#C4412E" />
            </>
        ),
    },
    {
        label: "우산 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#8FA9BC" />
                <g stroke="#DCE7EE" strokeWidth="2" strokeLinecap="round">
                    <path d="M20 18v8M34 14v8M52 16v8M66 20v8M16 38v8M70 42v8" />
                </g>
                <path d="M18 50a24 22 0 0 1 48 0z" fill="#E0B23E" />
                <path d="M42 50v20a5 5 0 0 1-10 0" stroke="#3B3F46" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M34 50a8 22 0 0 1 16 0z" fill="#C8952A" />
            </>
        ),
    },
    {
        label: "돛단배 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#F0D9A8" />
                <path d="M10 56h64v26H10z" fill="#3F7F95" />
                <path d="M41 20v34H22z" fill="#FFFFFF" />
                <path d="M45 28v26h16z" fill="#C4412E" />
                <path d="M20 58h44l-6 9H27z" fill="#5B4038" />
                <path d="M16 74q6-5 12 0t12 0 12 0 12 0" stroke="#CFE4EA" strokeWidth="2" fill="none" />
            </>
        ),
    },
    {
        label: "수박 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#CFE3D8" />
                <path d="M16 40h52a26 26 0 0 1-52 0z" fill="#3F7A4C" />
                <path d="M20 40h44a22 22 0 0 1-44 0z" fill="#F3F1DF" />
                <path d="M23 40h38a19 19 0 0 1-38 0z" fill="#D2473D" />
                <g fill="#2A2320">
                    <circle cx="34" cy="46" r="1.7" />
                    <circle cx="43" cy="50" r="1.7" />
                    <circle cx="51" cy="45" r="1.7" />
                </g>
            </>
        ),
    },
    {
        label: "보름달과 억새 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#2F4563" />
                <circle cx="46" cy="34" r="16" fill="#F3E3B0" />
                <path d="M10 68c16-8 40-8 64 0v14H10z" fill="#54624E" />
                <g stroke="#D9C9A0" strokeWidth="2" strokeLinecap="round" fill="none">
                    <path d="M20 78c0-14 2-20 6-28M28 78c1-12 4-18 9-24M60 78c0-10-2-16-5-22" />
                </g>
            </>
        ),
    },
    {
        label: "은행나무 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#C6D8E2" />
                <path d="M10 72c22-5 42-5 64 0v10H10z" fill="#B98A4E" />
                <path d="M42 74V46" stroke="#5B4038" strokeWidth="5" strokeLinecap="round" />
                <path d="M42 14c14 6 20 18 16 34-10 6-22 6-32 0-4-16 2-28 16-34z" fill="#E3AE33" />
                <g fill="#E3AE33">
                    <circle cx="22" cy="70" r="3" />
                    <circle cx="62" cy="72" r="3" />
                    <circle cx="66" cy="54" r="2.5" />
                </g>
            </>
        ),
    },
    {
        label: "찻잔 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#8A4B3A" />
                <path d="M22 44h34v10a16 16 0 0 1-34 0z" fill="#F3EBDD" />
                <path d="M56 47h4a6 6 0 0 1 0 13h-5" stroke="#F3EBDD" strokeWidth="3.5" fill="none" />
                <path d="M16 74h46" stroke="#D9B48F" strokeWidth="4" strokeLinecap="round" />
                <g stroke="#E7CDB4" strokeWidth="2.5" fill="none" strokeLinecap="round">
                    <path d="M32 36c-4-5 4-8 0-14M44 36c-4-5 4-8 0-14" />
                </g>
            </>
        ),
    },
    {
        label: "눈 내린 숲 우표",
        art: (
            <>
                <rect x="10" y="10" width="64" height="72" fill="#2F4563" />
                <circle cx="59" cy="25" r="7" fill="#F3E3B0" />
                <path d="M10 66c14-9 24-3 34-6s20-6 30-1v23H10z" fill="#E9EEF2" />
                <path d="M27 32l10 16h-5l8 13H14l8-13h-5z" fill="#55786A" />
                <path d="M53 42l7 11h-3l6 10H43l6-10h-3z" fill="#7B2D33" />
                <g fill="#FFFFFF">
                    <circle cx="18" cy="20" r="1.5" />
                    <circle cx="40" cy="18" r="1.5" />
                    <circle cx="47" cy="32" r="1.5" />
                    <circle cx="68" cy="42" r="1.5" />
                </g>
            </>
        ),
    },
]

function Stamp({ month, width = 84 }) {
    const stamp = STAMPS[month - 1]
    return (
        <svg role="img" aria-label={stamp.label} width={width} height={Math.round((width * 92) / 84)} viewBox="0 0 84 92">
            <rect x="2" y="2" width="80" height="88" fill="#FFFFFF" />
            <rect x="2" y="2" width="80" height="88" fill="none" stroke="#FAF8F1" strokeWidth="6" strokeLinecap="round" strokeDasharray="0 8" />
            {stamp.art}
        </svg>
    )
}

export default Stamp
