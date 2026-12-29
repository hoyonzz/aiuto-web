function WriteButton({ ref, onClick }) {
    return (
        <button ref={ref} type="button" className="write-button" aria-label="적기" onClick={onClick}>
            <svg aria-hidden="true" width="32" height="32" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 17l1-4.5L18.5 4a2.3 2.3 0 0 1 3.3 0l.2.2a2.3 2.3 0 0 1 0 3.3L13.5 16z" />
                <path d="M4 23c3-3 5-3 7-1s4 2 6 0 4-2 7 0" />
            </svg>
        </button>
    )
}

export default WriteButton
