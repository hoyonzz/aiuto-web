import Stamp from "./Stamp"
import Postmark from "./Postmark"

// 앞뒤 이동 화살표 그림
function arrowIcon(path) {
    return (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d={path} />
        </svg>
    )
}

// 네 화면의 머리말. arrows는 { prevLabel, nextLabel, onPrev, onNext }이고 없으면 화살표를 그리지 않는다.
// onToday가 있으면 "오늘" 버튼을, postmarkDate가 있으면 소인을 보여 준다
function ViewHeader({ name, nameRef, arrows, onToday, title, summary, stampMonth, postmarkDate, onOpenSettings }) {
    const classes = ["view-head"]
    if (postmarkDate) classes.push("view-head--postmark")
    if (onToday) classes.push("view-head--away")

    return (
        <header className={classes.join(" ")}>
            <div className={arrows ? "view-nav" : "view-nav view-nav--plain"}>
                {arrows && (
                    <button type="button" className="view-nav__arrow" aria-label={arrows.prevLabel} onClick={arrows.onPrev}>
                        {arrowIcon("M18 5l-9 9 9 9")}
                    </button>
                )}
                <span className="view-nav__name" ref={nameRef} tabIndex={-1} aria-live="polite">{name}</span>
                {arrows && (
                    <button type="button" className="view-nav__arrow" aria-label={arrows.nextLabel} onClick={arrows.onNext}>
                        {arrowIcon("M10 5l9 9-9 9")}
                    </button>
                )}
                {onToday && (
                    <button type="button" className="view-nav__today" onClick={onToday}>
                        <span>오늘</span>
                    </button>
                )}
            </div>
            <div className="view-head__text">
                <h1 className="view-head__title">{title}</h1>
                <p className="view-head__summary">{summary}</p>
            </div>
            <div className="view-stamp">
                <Stamp month={stampMonth} width={56} />
                {postmarkDate && <Postmark date={postmarkDate} width={82} />}
            </div>
            <button type="button" className="icon-button view-head__settings" aria-label="설정" onClick={onOpenSettings}>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                    <polygon points="22.00,11.79 24.84,12.14 24.84,15.86 22.00,16.21 21.22,18.09 22.98,20.35 20.35,22.98 18.09,21.22 16.21,22.00 15.86,24.84 12.14,24.84 11.79,22.00 9.91,21.22 7.65,22.98 5.02,20.35 6.78,18.09 6.00,16.21 3.16,15.86 3.16,12.14 6.00,11.79 6.78,9.91 5.02,7.65 7.65,5.02 9.91,6.78 11.79,6.00 12.14,3.16 15.86,3.16 16.21,6.00 18.09,6.78 20.35,5.02 22.98,7.65 21.22,9.91" />
                    <circle cx="14" cy="14" r="3.6" />
                </svg>
            </button>
        </header>
    )
}

export default ViewHeader
